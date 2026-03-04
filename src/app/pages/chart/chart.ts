import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartType } from 'chart.js';
import { Chatservice } from '../../services/chatservice';
import { BaseChartDirective } from 'ng2-charts';


@Component({
  selector: 'app-chart',
  standalone:true,
  imports: [BaseChartDirective],
  templateUrl: './chart.html',
  styleUrl: './chart.css',
})
export class Chart implements OnInit {

  public chartType: ChartType = 'line';

  public chartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        label: 'India GDP (USD)',
        data: [],
        tension: 0.4
      }
    ]
  };

  constructor(private cs: Chatservice) {}

  ngOnInit(): void {
    // ✅ First trigger API
    this.cs.fetchSalesData();

    // ✅ Then subscribe to BehaviorSubject
    this.cs.sales$.subscribe(data => {
      this.chartData.labels = data.map(item => item.year);
      this.chartData.datasets[0].data = data.map(item => item.sales);
    });
  }
}
