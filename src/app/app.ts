import { Component } from '@angular/core';
import { ExcalidrawWrapper } from './excalidraw-wrapper/excalidraw-wrapper';

@Component({
  selector: 'app-root',
  imports: [ExcalidrawWrapper],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
