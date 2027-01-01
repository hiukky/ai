/*
  Monochrome syntax highlighting, to match a site with no hue in it. Contrast
  and weight do the work colour usually does: the command a line runs is ink
  and bold, its arguments a step down, comments the faintest. The hex
  values mirror the `--p-*` tokens in app/global.css (the highlighter runs
  at build time and cannot read CSS variables).

  Shared by fenced code blocks (source.config.ts) and <InstallCommand>, so a
  command reads the same whichever one renders it.
*/
function mono(
  name: string,
  appearance: 'light' | 'dark',
  ink: string,
  muted: string,
  faint: string,
) {
  const command = { color: ink, font_weight: 700 };

  return {
    name,
    appearance,
    style: {
      'editor.foreground': ink,
      'editor.background': '#00000000',
      syntax: {
        comment: { color: faint, font_style: 'italic' },
        string: muted,
        number: muted,
        // In a shell line, every argument and flag of the command.
        variable: muted,
        function: command,
        keyword: command,
        tag: command,
        property: command,
        'property.json_key': ink,
        punctuation: muted,
        operator: muted,
      },
    },
  };
}

export const codeThemes = {
  light: mono('ai-mono-light', 'light', '#09090a', '#5d5d66', '#9a9aa3'),
  dark: mono('ai-mono-dark', 'dark', '#f4f4f5', '#9b9ba4', '#5e5e66'),
};
