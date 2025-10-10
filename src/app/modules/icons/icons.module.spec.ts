import {TestBed} from "@angular/core/testing";
import {MatIconTestingModule} from "@angular/material/icon/testing";
import {IconsModule} from "./icons.module";
import {myIconAbTesting, myIconAt} from "svg-icon-starter";

describe("Icons module", () => {
  beforeEach(() => TestBed.configureTestingModule(
    {
      imports: [MatIconTestingModule, IconsModule],
    }
  ))

  it("forRoot should provide correct module ", ()=> {
    let res = IconsModule.forRoot([myIconAbTesting]);
    expect(res).toBeDefined();
    expect(res.providers).toContain(myIconAbTesting);
  } )

});



