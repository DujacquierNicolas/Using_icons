import { Component } from '@angular/core';
import {myIconAbTesting} from "svg-icon-starter";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Using_Icons';
  protected readonly myIconAbTesting = myIconAbTesting;
}
