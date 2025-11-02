import React, { memo } from 'react';
import { type API } from 'storybook/manager-api';
import { IconButton } from 'storybook/internal/components';
import { TOOL_ID } from '../constants';
import { DownloadIcon } from '@storybook/icons';
import domtoimage from 'dom-to-image';

export const Tool = memo(function MyAddonSelector({ api }: { api: API }) {
  function handleDownloadClick() {
    const iframe = document.querySelector<HTMLIFrameElement>('iframe#storybook-preview-iframe');

    if (!iframe) return;

    const story = iframe.contentDocument?.querySelector<HTMLDivElement>('div#storybook-root > svg');

    if (!story) return;

    domtoimage
      .toPng(story)
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = 'screenshot.svg';
        link.href = dataUrl;
        link.click();

      })
      .catch((error) => {
        console.error('oops, something went wrong!', error);
      });
  }

  return (
    <IconButton key={TOOL_ID} title="Download as Image" onClick={handleDownloadClick}>
      <DownloadIcon />
    </IconButton>
  );
});
