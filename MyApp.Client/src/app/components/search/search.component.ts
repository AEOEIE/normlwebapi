import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SearchService } from '../../data/services/search.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.less'
})
export class SearchComponent {
  private searchService = inject(SearchService);
  private router = inject(Router);

  searchValue: string = '';

  onSearch(): void {
    if (this.searchValue.trim()) {
      this.searchService.setSearchTerm(this.searchValue);
      this.router.navigate(['/catalog']);
    }
  }
}
