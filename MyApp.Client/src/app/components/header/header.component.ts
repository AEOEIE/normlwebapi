import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router'; 
import { FormsModule } from '@angular/forms';
import { SearchService } from '../../data/services/search.service';
import { SearchComponent } from '../search/search.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, FormsModule, SearchComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.less'
})
export class HeaderComponent {
  //private searchService = inject(SearchService);
  //private router = inject(Router);

  //searchValue: string = '';

  //onSearch(): void {
  //  if (this.searchValue.trim()) {
  //    this.searchService.setSearchTerm(this.searchValue);
  //    this.router.navigate(['/catalog']);  
  //  }
  //}
}
