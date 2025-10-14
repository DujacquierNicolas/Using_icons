import {Inject, InjectionToken, makeEnvironmentProviders, ModuleWithProviders, NgModule} from "@angular/core";
import {MatIconModule, MatIconRegistry} from "@angular/material/icon";
import {starkIcon} from "svg-icon-starter/dist/";
import {DomSanitizer} from "@angular/platform-browser";

export const ICONS_PROVIDER = new InjectionToken<starkIcon[]>("iconsProviders");

@NgModule(
  {imports: [MatIconModule]}
)
export class IconsModule {

  public constructor(
    iconRegistry: MatIconRegistry,
    domSanitizer: DomSanitizer,
    @Inject(ICONS_PROVIDER) iconsToInject: starkIcon[]
  ) {

    // iconsToInject.forEach((icon) => iconRegistry.getNamedSvgIcon(icon.name).subscribe({error: () => {
    //   iconRegistry.addSvgIconLiteral(icon.name, domSanitizer.bypassSecurityTrustHtml(icon.data))
    // } }) );
    iconsToInject.forEach((icon) => {console.log(icon); iconRegistry.addSvgIconLiteral(icon.name, domSanitizer.bypassSecurityTrustHtml(icon.data))} );

  }

  public static forRoot(myIcons: starkIcon[]): ModuleWithProviders<IconsModule> {
    return {
      ngModule: IconsModule,
      providers: [MatIconRegistry, makeEnvironmentProviders([{provide: ICONS_PROVIDER, useValue: myIcons}])]
    }
  }

  public static forChild(myIcons: starkIcon[]): ModuleWithProviders<IconsModule> {
    return {
      ngModule: IconsModule,
      providers: [MatIconRegistry, makeEnvironmentProviders([{provide: ICONS_PROVIDER, useValue: myIcons}])]
    }
  }

}
