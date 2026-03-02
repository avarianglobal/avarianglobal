/**
 * Source info integration for B12 site builder.
 * When enabled (BUILD_DEV=true), injects source information
 * into the built output for the editing UI.
 */
export default function sourceInfoIntegration(options = {}) {
  const { enabled = false, hideToolbar = false } = options;

  return {
    name: 'source-info-integration',
    hooks: {
      'astro:config:setup': ({ updateConfig, logger }) => {
        if (!enabled) return;

        logger.info('Source info integration enabled');

        updateConfig({
          vite: {
            define: {
              '__SOURCE_INFO_ENABLED__': JSON.stringify(true),
              '__HIDE_TOOLBAR__': JSON.stringify(hideToolbar),
            },
          },
        });
      },
    },
  };
}
