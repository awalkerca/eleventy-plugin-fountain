import { Fountain } from 'fountain-js';

const fountain = new Fountain();

export default function eleventyPluginFountain(eleventyConfig, options = {}) {
    const {
        // Allow customization of the note replacement
        noteStartTag = '<span class="note">',
        noteEndTag = '</span>',
        // Allow customization of the template format name
        templateFormat = 'fountain'
    } = options;

    // Add fountain as a template format
    eleventyConfig.addTemplateFormats(templateFormat);

    // Add the fountain extension
    eleventyConfig.addExtension(templateFormat, {
        compile: async (inputContent) => {
            let output = fountain.parse(inputContent);

            return async () => {
                return output.html.script
                    .replaceAll('<!--', noteStartTag)
                    .replaceAll('-->', noteEndTag);
            }
        }
    });
}