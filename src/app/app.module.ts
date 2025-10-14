import { NgModule } from '@angular/core';
import { BrowserModule, DomSanitizer} from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MatIconModule, MatIconRegistry } from "@angular/material/icon";
import {
  myIconAbjadArabic,
  myIconAbTesting,
  myIconPacMan,
} from "svg-icon-starter/dist/"
import {IconsModule} from "./modules/icons/icons.module";


@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatIconModule,
    IconsModule.forRoot([
      myIconAbTesting, myIconPacMan, myIconAbjadArabic
      // myIconAbjadArabic, myIconApps, myIconAccount, myIconAccountArrowLeftOutline, myIconAccountBadgeHorizontal,
      // myIconAccountBoxMultipleOutline, myIconGamepad, myIconHospitalBoxOutline, myIconIceCream, myIconJellyfishOutline, myIconKarate, myIconLadybug,
      // myIconMagnet, myIconNail, myIconAt, myIconQi, myIconRabbit, myIconSafe
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
