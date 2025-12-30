import {Component, OnInit, signal, ChangeDetectionStrategy} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,MatSlideToggleModule,MatButtonModule,MatFormFieldModule,MatIconModule,MatInputModule],
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit{
  protected readonly title = signal('AngularEsdevenimentsJordi');
  tecla:any;
  cont:number;
  form1:any;
  form2:any;
  form3:any;
  num1:number;
  num2:number;
  num3:number;
  constructor() {
    this.tecla = '';
    this.cont = 0;
    this.form1 = '';
    this.form2 = 0;
    this.form3 = 0;
    this.num1 = 0;
    this.num2 = 0;
    this.num3 = 0;
    document.body.style.background = "green";

  }
  ngOnInit() {
    let mostrarTecla = document.getElementById("tecla")!;
    let llistaTecla: string[] = [];

    document.addEventListener("keypress", (event: KeyboardEvent) => {
      // @ts-ignore
      llistaTecla.push(event.key)
      mostrarTecla.textContent = llistaTecla.join("");
    });

    let video = document.getElementById("vidio") as HTMLVideoElement
    let codiLletres = document.getElementById("tecla")!;
    document.addEventListener("keypress", (event: KeyboardEvent) => {
      // @ts-ignore
    if (codiLletres === "q" || codiLletres === "Q") {
      video.style.display = "block";
      video.play();
      if (codiLletres === "w" || codiLletres === "W") {
        if (codiLletres === "e" || codiLletres === "E") {
          if (codiLletres === "r" || codiLletres === "R") {
            if (codiLletres === "t" || codiLletres === "T") {
              if (codiLletres === "y" || codiLletres === "Y") {
                const iframe = document.createElement("iframe")
                iframe.src = "https://www.youtube.com/watch?v=RCA3EfKUJMw"
                iframe.width = "400"
                iframe.height = "2"
              }
            }
          }
        }
      }
    }
    });
  }

  clickBotocolor() {
    document.body.style.background = "blue"
  }
  deixarClick() {
    document.body.style.background = "orange"
  }
  clicarEtiqueta() {
    this.cont += 1
  }
  reiniciarContador() {
    this.cont = 0
  }
  botoEnviar() {
    console.log("Primer Camp: " + this.form1)
    console.log("Segon Camp: " + this.form2)
    console.log("Tercer Camp: " + this.form3)
  }
  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
  operarSum() {
    this.num3 = this.num1 + this.num2;
  }
  operarRes() {
    this.num3 = this.num1 - this.num2;
  }
  operarMul() {
    this.num3 = this.num1 * this.num2;
  }
  operarDiv() {
    this.num3 = this.num1 / this.num2;
  }
}
