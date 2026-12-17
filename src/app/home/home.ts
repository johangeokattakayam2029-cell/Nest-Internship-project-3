import { Component } from '@angular/core';
import { Corousel } from '../corousel/corousel';
import { Accordion } from '../accordion/accordion';

@Component({
  imports: [Corousel, Accordion],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
