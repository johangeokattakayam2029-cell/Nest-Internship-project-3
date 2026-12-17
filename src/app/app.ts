import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Accordion } from './accordion/accordion';
import { Corousel } from './corousel/corousel';
import { Home } from './home/home';
import { About } from './about/about';
import { Services } from './services/services';
import { Contact } from './contact/contact';
import { S1 } from './s1/s1';
import { S2 } from './s2/s2';
import { S3 } from './s3/s3';
import { S4 } from './s4/s4';
import { S5 } from './s5/s5';
import { S6 } from './s6/s6';
import { S7 } from './s7/s7';
import { S8 } from './s8/s8';
import { Footer } from './footer/footer';

@Component({
  imports: [Navbar,  Footer, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('pj1');
}

