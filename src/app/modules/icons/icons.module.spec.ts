import {TestBed} from "@angular/core/testing";
import {MatIconTestingModule} from "@angular/material/icon/testing";
import {IconsModule} from "./icons.module";
import {myIconAbTesting, myIconAt} from "svg-icon-starter/dist";
import {DomSanitizer} from "@angular/platform-browser";
import {MatIconRegistry} from "@angular/material/icon";
import {starkIcon} from "svg-icon-starter/dist";

describe("IconsModule with MatIconTestingModule", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatIconTestingModule],
      providers: [
        { provide: DomSanitizer, useValue: { bypassSecurityTrustHtml: (data: any) => data } },
        { provide: "iconsProviders", useValue: [myIconAbTesting] }
      ]
    });
  });

  it("Should register icon without error", () => {
    const registry = TestBed.inject(MatIconRegistry);
    const sanitizer = TestBed.inject(DomSanitizer);
    new IconsModule(registry, sanitizer, [myIconAbTesting]);

    expect(true).toBeTrue(); //Test pour être sûr qu'il n'y a pas d'erreur lors de l'enregistrement des icones
  });
});


describe("IconsModule", () => {

  it("forRoot should return a valid ModuleWithProviders", () => {
    const res = IconsModule.forRoot([myIconAbTesting]);

    expect(res).toBeDefined(); //Test si ça renvoie bien un objet
    expect(res.ngModule).toBe(IconsModule); //Test si le ngModule est bien un IconsModule
    expect(res.providers).toBeDefined(); //Test si il y a bien un champ providers
  });

  it("forChild should return a valid ModuleWithProviders", () => {
    const res = IconsModule.forChild([myIconAt]);

    expect(res).toBeDefined();
    expect(res.ngModule).toBe(IconsModule);
    expect(res.providers).toBeDefined();
  });
});

describe("Constructor behavior", () => {
  let iconRegistrySpy: jasmine.SpyObj<MatIconRegistry>;
  let domSanitizerSpy: jasmine.SpyObj<DomSanitizer>;

  const mockIcons: starkIcon[] = [
    { name: "ab_testing", data: "<svg>1</svg>" },
    { name: "at", data: "<svg>2</svg>" }
  ];

  beforeEach(() => {
    iconRegistrySpy = jasmine.createSpyObj("MatIconRegistry", ["addSvgIconLiteral"]);
    domSanitizerSpy = jasmine.createSpyObj("DomSanitizer", ["bypassSecurityTrustHtml"]);
    domSanitizerSpy.bypassSecurityTrustHtml.and.callFake((data) => data);
  });

  it("should register all provided icons", () => {

    new IconsModule(iconRegistrySpy, domSanitizerSpy, mockIcons);

    mockIcons.forEach(icon => {
      expect(domSanitizerSpy.bypassSecurityTrustHtml).toHaveBeenCalledWith(icon.data); // Test pour savoir si le svg est bien sanitize
    });

    mockIcons.forEach(icon => {
      expect(iconRegistrySpy.addSvgIconLiteral)
        .toHaveBeenCalledWith(icon.name, icon.data); // Test pour savoir si pour chaque mockIcons la méthode addSvgIconLiteral est appelé avec les param name et data
    });
  });
});







