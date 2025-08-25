import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: [],  // no necesitamos estilos locales, todo está en styles.css
})
export class AppComponent {
  p1Name = 'Jugador 1';
  p2Name = 'Jugador 2';

  p1Hp = 100;
  p2Hp = 100;
  terminado = false;

  // --- Ataques ---
  atacarP1() {
    if (this.terminado) return;
    const dano = this.rand(8, 18);
    this.p2Hp = Math.max(0, this.p2Hp - dano);
    this.checkWinner();
  }

  atacarP2() {
    if (this.terminado) return;
    const dano = this.rand(8, 18);
    this.p1Hp = Math.max(0, this.p1Hp - dano);
    this.checkWinner();
  }

  // --- Utilidades ---
  reset() {
    this.p1Hp = 100;
    this.p2Hp = 100;
    this.terminado = false;
  }

  rand(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  private checkWinner() {
    if (this.p1Hp === 0 || this.p2Hp === 0) {
      this.terminado = true;
      const ganador = this.p1Hp === 0 ? this.p2Name : this.p1Name;
      alert(`¡${ganador} ganó!`);
    }
  }
}
