import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RouterLink } from "@angular/router";
import { IGenero } from '../Interface/PeliculaInterface';

const ELEMENT_DATA: IGenero[] = [
  {id:1,nombre:"Terror"},
  {id:2,nombre:"Acción"},
  {id:3,nombre:"Romance"},
  {id:4,nombre:"Comedia"},
  {id:5,nombre:"Drama"}
]

@Component({
  selector: 'app-genero',
  standalone: true,
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    RouterLink
  ],
  templateUrl: './genero.html',
  styleUrl: './genero.css',
})

export class Genero implements OnInit {

  displayedColumns: string[] = ['id', 'nombre', 'accion'];

  dataSource = new MatTableDataSource<any>(ELEMENT_DATA);

  ngOnInit(): void {}

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}