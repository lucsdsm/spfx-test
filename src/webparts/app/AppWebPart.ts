import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import App from './components/App';

export default class AppWebPart extends BaseClientSideWebPart<Record<string, never>> {
  private _root: Root | undefined;

  public render(): void {
    if (!this._root) {
      this._root = createRoot(this.domElement);
    }

    this._root.render(React.createElement(App));
  }

  protected onDispose(): void {
    this._root?.unmount();
    this._root = undefined;
  }
}
