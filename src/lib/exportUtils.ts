import JSZip from 'jszip';
import { ComponentItem, getFrameworkMeta, toPascalCase } from '../types/component';
import { buildSandboxHtml } from './sandboxBuilder';

export function parseDependencies(depsRaw: string, libraries: string[]): string[] {
  const fromText = depsRaw
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const fromLibs: string[] = [];
  if (libraries.includes('gsap')) fromLibs.push('gsap');
  if (libraries.includes('three')) fromLibs.push('three');
  if (libraries.includes('lucide')) fromLibs.push('lucide-react');
  if (libraries.includes('motion')) fromLibs.push('framer-motion');
  return Array.from(new Set([...fromText, ...fromLibs]));
}

export function buildSingleFileCode(component: ComponentItem): { filename: string; content: string } {
  const pascal = toPascalCase(component.slug);
  const meta = getFrameworkMeta(component.framework);
  const deps = parseDependencies(component.dependencies, component.libraries);
  const installHint = deps.length > 0 ? `// Install: npm install ${deps.join(' ')}\n\n` : '';

  if (component.framework === 'react' || component.framework === 'react-native') {
    const cssNote = component.codeCss.trim()
      ? `/* Companion CSS (save as ${component.slug}.css and import below) */\n/*\n${component.codeCss.trim()}\n*/\nimport './${component.slug}.css';\n\n`
      : '';
    const extraScript = component.codeScript.trim() ? `${component.codeScript.trim()}\n\n` : '';
    return {
      filename: `${pascal}.tsx`,
      content: `${installHint}${cssNote}${extraScript}${component.codeMarkup.trim()}\n`,
    };
  }

  if (component.framework === 'vue') {
    const hasTemplateTag = /<template[\s>]/i.test(component.codeMarkup);
    const tpl = hasTemplateTag
      ? component.codeMarkup.trim()
      : `<template>\n${component.codeMarkup.trim()}\n</template>`;
    const scriptBlock = component.codeScript.trim()
      ? `\n\n<script>\n${component.codeScript.trim()}\nexport default typeof componentConfig !== 'undefined' ? componentConfig : {};\n</script>`
      : '';
    const styleBlock = component.codeCss.trim()
      ? `\n\n<style scoped>\n${component.codeCss.trim()}\n</style>`
      : '';
    return {
      filename: `${pascal}.vue`,
      content: `${tpl}${scriptBlock}${styleBlock}\n`,
    };
  }

  if (component.framework === 'svelte') {
    const scriptBlock = component.codeScript.trim()
      ? `<script>\n${component.codeScript.trim()}\n</script>\n\n`
      : '';
    const styleBlock = component.codeCss.trim()
      ? `\n\n<style>\n${component.codeCss.trim()}\n</style>`
      : '';
    return {
      filename: `${pascal}.svelte`,
      content: `${scriptBlock}${component.codeMarkup.trim()}${styleBlock}\n`,
    };
  }

  if (component.framework === 'threejs') {
    if (component.codeScript.trim() && !component.codeMarkup.trim()) {
      return {
        filename: `${component.slug}.ts`,
        content: `${installHint}${component.codeScript.trim()}\n`,
      };
    }
    return {
      filename: `${component.slug}.html`,
      content: buildSandboxHtml(component, component.previewBg),
    };
  }

  if (component.framework === 'webgl') {
    if (!component.codeScript.trim()) {
      return {
        filename: `${component.slug}.frag`,
        content: `${component.codeMarkup.trim()}\n`,
      };
    }
    return {
      filename: `${component.slug}.${meta.fileExt}`,
      content: buildSandboxHtml(component, component.previewBg),
    };
  }

  return {
    filename: `${component.slug}.html`,
    content: buildSandboxHtml(component, component.previewBg),
  };
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadComponentFile(component: ComponentItem): void {
  const { filename, content } = buildSingleFileCode(component);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  triggerBlobDownload(blob, filename);
}

export async function exportComponentsZip(components: ComponentItem[], bundleName: string): Promise<void> {
  const zip = new JSZip();
  const root = zip.folder(bundleName) ?? zip;
  const allDeps = new Set<string>();
  const barrelExports: string[] = [];

  for (const comp of components) {
    const compDir = root.folder(comp.slug) ?? root;
    const { filename, content } = buildSingleFileCode(comp);
    compDir.file(filename, content);

    if (comp.codeCss.trim()) {
      compDir.file(`${comp.slug}.css`, comp.codeCss.trim() + '\n');
    }

    if (comp.framework === 'threejs' || comp.framework === 'webgl') {
      if (comp.codeScript.trim()) {
        compDir.file('scene.ts', comp.codeScript.trim() + '\n');
      }
      if (comp.codeMarkup.trim()) {
        compDir.file(
          comp.framework === 'webgl' ? 'shader.frag' : 'overlay.html',
          comp.codeMarkup.trim() + '\n',
        );
      }
    }

    const deps = parseDependencies(comp.dependencies, comp.libraries);
    deps.forEach((d) => allDeps.add(d));

    const installLine = deps.length ? `\`\`\`bash\nnpm install ${deps.join(' ')}\n\`\`\`\n` : 'No external runtime packages required.\n';
    compDir.file(
      'README.md',
      `# ${comp.title}\n\n${comp.description || 'Exported from Component Gallery.'}\n\n## Framework & Libraries\n- Framework: ${getFrameworkMeta(comp.framework).label}\n- Libraries: ${comp.libraries.join(', ') || 'None'}\n- Tags: ${comp.tags.join(', ') || 'None'}\n\n## Dependencies\n${installLine}`,
    );

    if (comp.framework === 'react') {
      const pascal = toPascalCase(comp.slug);
      barrelExports.push(`export { default as ${pascal} } from './${comp.slug}/${pascal}';`);
    }
  }

  if (barrelExports.length > 0) {
    root.file('index.ts', barrelExports.join('\n') + '\n');
  }

  root.file(
    'dependencies.json',
    JSON.stringify(
      {
        name: bundleName,
        packages: Array.from(allDeps).sort(),
        installCommand: allDeps.size > 0 ? `npm install ${Array.from(allDeps).sort().join(' ')}` : '',
      },
      null,
      2,
    ) + '\n',
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(blob, `${bundleName}.zip`);
}

interface DirectoryHandleLike {
  name: string;
  getDirectoryHandle: (name: string, opts?: { create?: boolean }) => Promise<DirectoryHandleLike>;
  getFileHandle: (name: string, opts?: { create?: boolean }) => Promise<{
    createWritable: () => Promise<{ write: (data: string) => Promise<void>; close: () => Promise<void> }>;
  }>;
}

export async function saveToLocalProjectFolder(
  components: ComponentItem[],
): Promise<{ status: 'saved'; count: number; folderName: string } | { status: 'unsupported' | 'cancelled' | 'blocked'; message?: string }> {
  const picker = (window as unknown as { showDirectoryPicker?: (opts?: { mode?: string }) => Promise<DirectoryHandleLike> })
    .showDirectoryPicker;
  if (typeof picker !== 'function') {
    return { status: 'unsupported' };
  }

  try {
    const dirHandle = await picker({ mode: 'readwrite' });
    for (const comp of components) {
      const subDir = await dirHandle.getDirectoryHandle(comp.slug, { create: true });
      const { filename, content } = buildSingleFileCode(comp);

      const fileHandle = await subDir.getFileHandle(filename, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(content);
      await writable.close();

      if (comp.codeCss.trim()) {
        const cssHandle = await subDir.getFileHandle(`${comp.slug}.css`, { create: true });
        const cssWritable = await cssHandle.createWritable();
        await cssWritable.write(comp.codeCss.trim() + '\n');
        await cssWritable.close();
      }
    }
    return { status: 'saved', count: components.length, folderName: dirHandle.name };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return { status: 'cancelled' };
    }
    return {
      status: 'blocked',
      message: err instanceof Error ? err.message : 'Direct folder write is blocked in embedded frames.',
    };
  }
}
