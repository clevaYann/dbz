import { HttpClient } from '@angular/common/http';
import { Component, effect, inject, signal } from '@angular/core';
import { CharactersInfos } from '../models/characters-infos';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs/operators';

@Component({
	selector: 'app-characters',
	imports: [AsyncPipe],
	templateUrl: './characters.html',
	styleUrl: './characters.scss',
})
export class Characters {
	private readonly http = inject(HttpClient);
	currentPage = signal(1);
	characters$!: Observable<CharactersInfos[]>; // Cette variable n'est pas définie tout de suite mais elle le sera avant utilisation, c'est pour ça que je mets un ! après le nom.

	nextCharacters() {
		this.currentPage.update(page => page > 7 ? page : page + 1);
	}

	previousCharacters() {
		this.currentPage.update(page => page <= 1 ? page : page - 1);
	}

	getCharacters(page: number): Observable<CharactersInfos[]> {
		return this.http.get<any>(`https://dragonball-api.com/api/characters?page=${page}&limit=10`)
			.pipe(
                map(response => {
                    return response.items.map((char: any) => ({
                        id: char.id,
                        name: char.name,
                        ki: char.ki,
                        maxKi: char.maxKi,
                        race: char.race,
                        gender: char.gender,
                        description: char.description,
                        imageUrl: char.image,
                        affiliation: char.affiliation
                    }) as CharactersInfos);
                })
            );
	}

	refreshCharacters = effect(() => {
		this.characters$ = this.getCharacters(this.currentPage());
	});
}
