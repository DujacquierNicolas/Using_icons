import { NgModule } from '@angular/core';
import { BrowserModule} from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MatIconModule } from "@angular/material/icon";
import {IconsModule} from "./modules/icons/icons.module";
import {
  mdiIconAbTesting,
  mdiIconAbjadArabic,
  mdiIconPacMan,
} from "svg-icon-starter/dist"


@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatIconModule,
    IconsModule.forRoot([
      mdiIconAbTesting, mdiIconAbjadArabic, mdiIconPacMan
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
