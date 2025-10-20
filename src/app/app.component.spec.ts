import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import {MatIconTestingModule} from "@angular/material/icon/testing";
import {MatIconModule,} from "@angular/material/icon";
import {By} from "@angular/platform-browser";
import {mdiIconAbTesting} from "svg-icon-starter/dist";

describe('AppComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [RouterTestingModule, MatIconModule, MatIconTestingModule,],
    declarations: [AppComponent],
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'Using_Icons'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Using_Icons');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.content span')?.textContent).toContain('Using_Icons app is running!');
  });

  it('should use the correct icon name for mdiIconAbTesting', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const iconDebugEl = fixture.debugElement.query(By.css('mat-icon'));// Sert à récupérer <mat-icon>

    const iconName = iconDebugEl.attributes['ng-reflect-svg-icon'];// Vérifie que le nom passé à [svgIcon] correspond bien

    expect(iconName).toBe(mdiIconAbTesting.name);
  });
});
