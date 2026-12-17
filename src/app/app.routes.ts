import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Services } from './services/services';
import { Service } from '@angular/core';
import { Contact } from './contact/contact';
import { Products } from './products/products';

export const routes: Routes = [
    {
        path:"",component:Home
    },
     {
        path:"about",component:About
    },
     {
        path:"services",component:Services
    },
     {
        path:"contact",component:Contact
    },
    {
        path:"products",component:Products
    }
];
