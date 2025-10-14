import { Component } from '@angular/core';
import {
  myIconAbjadArabic,
  myIconAbTesting,
  myIconAccount, myIconAccountArrowLeftOutline, myIconAccountBoxMultipleOutline,
  myIconApps,
  myIconAt, myIconGamepad,
  myIconPacMan,
  myIconRabbit
} from "svg-icon-starter/dist/";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Using_Icons';
  protected readonly myIconAbTesting = myIconAbTesting;
  protected readonly myIconAbjadArabic = myIconAbjadArabic;
  protected readonly myIconPacMan = myIconPacMan;


}
