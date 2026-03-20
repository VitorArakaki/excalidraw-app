import { Component, ElementRef, OnDestroy, AfterViewInit, viewChild } from '@angular/core';
import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Excalidraw } from '@excalidraw/excalidraw';

@Component({
  selector: 'app-excalidraw-wrapper',
  template: '<div #container class="excalidraw-container"></div>',
  styles: `
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .excalidraw-container {
      width: 100%;
      height: 100%;
    }
  `,
})
export class ExcalidrawWrapper implements AfterViewInit, OnDestroy {
  private root: Root | null = null;
  readonly container = viewChild.required<ElementRef<HTMLDivElement>>('container');

  ngAfterViewInit(): void {
    const el = this.container().nativeElement;
    this.root = createRoot(el);
    this.root.render(React.createElement(Excalidraw));
  }

  ngOnDestroy(): void {
    this.root?.unmount();
    this.root = null;
  }
}
