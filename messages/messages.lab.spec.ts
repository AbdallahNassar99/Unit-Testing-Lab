import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessagesForLab } from './messages.lab';
import { MessageService } from '../../services/message/message.service';
import { By } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core';

describe("Lab Messages Component Test Suite:", () => {

  let component: MessagesForLab;
  let fixture: ComponentFixture<MessagesForLab>;
  let messageSrv: MessageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MessagesForLab],
      providers: [MessageService, provideZonelessChangeDetection()]
    });

    fixture = TestBed.createComponent(MessagesForLab);
    component = fixture.componentInstance;
    messageSrv = TestBed.inject(MessageService);
  });

  it("should render an empty template initially", () => {
    fixture.detectChanges();
    const hostEl = fixture.nativeElement as HTMLElement;
    expect(hostEl.querySelector("#container")).toBeNull();
  });

  it("should display messages inside div.msg after providing data", () => {
    messageSrv.messages.push(
      { id: 100, message: "Sample Msg One" },
      { id: 101, message: "Sample Msg Two" }
    );

    fixture.detectChanges();

    const msgBox = fixture.debugElement.query(By.css("div.msg"));
    expect(msgBox).not.toBeNull();
    expect(msgBox.nativeElement.textContent).toContain("Sample Msg One");
  });

});
