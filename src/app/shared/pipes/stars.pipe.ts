import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stars',
  standalone: true,
  pure: true
})
export class StarsPipe implements PipeTransform {
  transform(rating: number): string[] {
    if (!rating || rating < 0 || rating > 5) return [];
    return Array(Math.floor(rating)).fill('⭐');
  }
}
