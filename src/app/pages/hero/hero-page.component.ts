import { Component, signal } from "@angular/core";



@Component({
    selector: 'app-hero-page',
    templateUrl: './hero-page.component.html',
    styleUrls: ['./hero-page.component.css']
})

export class HeroPageComponent {
    name = signal('Ironman');
    age = signal(45);

    getHeroDescription() {
        return `${this.name()} is ${this.age()} years old.`;
    }

    changeHero() {
        this.name.set('Spider-Man');
        this.age.set(22);
    }

    resetForm() {
        this.name.set('Ironman');
        this.age.set(45);
    }
    changeAge() {
        this.age.set(60);
    }
}