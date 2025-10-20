import { Component } from '@angular/core';
import {
  mdiIconAbTesting,
  mdiIconAbjadArabic,
  mdiIconPacMan,
} from "svg-icon-starter/dist"

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Using_Icons';
  protected readonly mdiIconAbTesting = mdiIconAbTesting;
  protected readonly mdiIconAbjadArabic = mdiIconAbjadArabic;
  protected readonly mdiIconPacMan = mdiIconPacMan;

}
