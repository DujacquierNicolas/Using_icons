import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {MatIconModule, MatIconRegistry} from "@angular/material/icon";
import {myIconAbTesting} from "svg-icon-starter"


@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
  public constructor( iconRegistry: MatIconRegistry) {
    iconRegistry.addSvgIconLiteral(myIconAbTesting.name, myIconAbTesting.data);
  }
}
