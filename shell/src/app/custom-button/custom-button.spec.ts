import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomButtom } from './custom-buttom';

describe('CustomButtom', () => {
  let component: CustomButtom;
  let fixture: ComponentFixture<CustomButtom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomButtom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomButtom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
