import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UseraddressComponent } from './useraddress.component';

describe('UseraddressComponent', () => {
  let component: UseraddressComponent;
  let fixture: ComponentFixture<UseraddressComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UseraddressComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UseraddressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the GST amount without adding it again to the grand total', () => {
    const totals = component.calculateTotals([
      { quantity: 2, mrp: 100, price: 80, gst_rate: 18 },
      { quantity: 1, mrp: 50, price: 40, gst_rate: 5 }
    ]);

    expect(totals.totalMrp).toBe(250);
    expect(totals.totalPrice).toBe(200);
    expect(totals.totalDiscount).toBe(50);
    expect(totals.totalGst).toBeCloseTo(30.8, 2);
    expect(totals.grandTotal).toBe(200);
  });

  it('should show 108 GST and keep the final product total at 900', () => {
    const totals = component.calculateTotals([
      { quantity: 1, mrp: 1200, price: 900, gst_rate: 12 }
    ]);

    expect(totals.totalGst).toBe(108);
    expect(totals.grandTotal).toBe(900);

    component.userCheckOutData = [{ quantity: 1, price: 900, gst_rate: 12 }];
    component.grandTotal = null;
    expect(component.calculateOrderAmount()).toBe(900);
  });
});
