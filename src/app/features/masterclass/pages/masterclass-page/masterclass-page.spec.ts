import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterclassPage } from './masterclass-page';

describe('MasterclassPage', () => {
  let component: MasterclassPage;
  let fixture: ComponentFixture<MasterclassPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MasterclassPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MasterclassPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
