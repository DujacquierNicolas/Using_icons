import {Inject, InjectionToken, makeEnvironmentProviders, ModuleWithProviders, NgModule} from "@angular/core";
import {MatIconModule, MatIconRegistry} from "@angular/material/icon";
import {DomSanitizer} from "@angular/platform-browser";
import {mdiIcon} from "svg-icon-starter/dist";


export const ICONS_PROVIDER = new InjectionToken<mdiIcon[]>("iconsProviders");

@NgModule(
  {imports: [MatIconModule]}
)
export class IconsModule {

  public constructor(
    iconRegistry: MatIconRegistry,
    domSanitizer: DomSanitizer,
    @Inject(ICONS_PROVIDER) iconsToInject: mdiIcon[]
  ) {

    // iconsToInject.forEach((icon) => iconRegistry.getNamedSvgIcon(icon.name).subscribe({error: () => {
    //   iconRegistry.addSvgIconLiteral(icon.name, domSanitizer.bypassSecurityTrustHtml(icon.data))
    // } }) );
    iconsToInject.forEach((icon) => {console.log(icon); iconRegistry.addSvgIconLiteral(icon.name, domSanitizer.bypassSecurityTrustHtml(icon.data))} );

  }

  public static forRoot(mdiIcons: mdiIcon[]): ModuleWithProviders<IconsModule> {
    return {
      ngModule: IconsModule,
      providers: [MatIconRegistry, makeEnvironmentProviders([{provide: ICONS_PROVIDER, useValue: mdiIcons}])]
    }
  }

  public static forChild(mdiIcons: mdiIcon[]): ModuleWithProviders<IconsModule> {
    return {
      ngModule: IconsModule,
      providers: [MatIconRegistry, makeEnvironmentProviders([{provide: ICONS_PROVIDER, useValue: mdiIcons}])]
    }
  }

}
