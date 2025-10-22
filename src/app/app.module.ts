import { NgModule } from '@angular/core';
import { BrowserModule} from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MatIconModule } from "@angular/material/icon";
import {IconsModule} from "./modules/icons/icons.module";
import { createMdiIcon } from './modules/icons/mdi-icons';


@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatIconModule,
    IconsModule.forRoot([
      createMdiIcon('mdiAbTesting'),
      createMdiIcon('mdiAbjadArabic'),
      createMdiIcon('mdiPacMan')
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
