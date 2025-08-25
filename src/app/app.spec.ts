import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app';  // Cambié de 'App' a 'AppComponent'

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],  // Cambié de 'App' a 'AppComponent'
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);  // Cambié de 'App' a 'AppComponent'
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);  // Cambié de 'App' a 'AppComponent'
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Mini Batalla 🥊');  // Actualicé el texto
  });
});
