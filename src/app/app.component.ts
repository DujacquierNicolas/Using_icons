import { Component } from '@angular/core';
import { createMdiIcon, MdiIcon } from './modules/icons/mdi-icons';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Using_Icons';
  // on crée maintenant les objets MdiIcon directement
  protected readonly mdiIconAbTesting: MdiIcon = createMdiIcon('mdiAbTesting');
  protected readonly mdiIconAbjadArabic: MdiIcon = createMdiIcon('mdiAbjadArabic');
  protected readonly mdiIconPacMan: MdiIcon = createMdiIcon('mdiPacMan');
}
