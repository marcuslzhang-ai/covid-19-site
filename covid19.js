/* JSON Demonstration Using COVID-19 Data
   Populate HTML by dynamically adding rows
 */

   async function getData() {

    // Define variables to store data
    const state = [];
    const positive = [];
    const hospitalized = [];

    const tbodyEl = document.querySelector('tbody');  // Select <tbody> element
    // querySelector retrieves an element using any valid CSS selector (class, id, or tag)
    // This returns a node list which supports array methods such as forEach
    // Newer method compared to getElementById and is the preferred method to use between the two. 
    // Always grabs the first element that matches the criteria. 

    // getElementById() is another option but it only selects by id
    // getElementById() returns an HTML collection that will change as the DoM changes

    const data = await fetch('covid19.json')  // fetch data
      .then(data => data.json())              // Convert response to JS object. 
      .then(data => {
        console.log(data);

        // Push data into the HTML table and add the rows one at a time
        for(let i = 0; i < data.length; i++) {
          state.push(data[i].state);
          positive.push(data[i].positive);
          hospitalized.push(data[i].hospitalizedCurrently);
          console.log(state[i], positive[i]);
        }
      });
    
      const ctx = document.getElementById('myChart')
      const myChart = new Chart(ctx, {
        type: "line", 
        data: {
          labels: state,
          datasets: [{
            borderColor: '#FF0000',
            backgroundColor: '#ff00003f',
            label: "Positive cases",
            data: positive,
            tension: 0.4
          }]
        },
        options: {
          plugins: {
            title: {
              color: 'black',
              display: true,
              text: "COVID-19 Cases per State", 
              font: {
                size: 35,
                family: 'Times New Roman',
                weight: 'bold',
              }
            },
            legend: {
              labels: {
                color: '#000000',
                display: true,
                font: {
                  family: 'Times New Roman',
                  size: 17
                }
              }
            }, 
            scales: {
              x: {
                tickColor: 'black'
              },
              y: {
                ticks: {
                  tickColor: 'black'
                }
              }
            }
          }
        }
      });
      const average = Math.round(positive.reduce((sum, value) => sum + value, 0) / positive.length);
      const hosp = Math.round(hospitalized.reduce((sum, value) => sum + value, 0) / positive.length);
      console.log(average);
      document.getElementById('average').innerHTML = `Average of Positive Cases: <br> <strong> ${average.toLocaleString()} </strong>`;
      document.getElementById('average2').innerHTML = `Average of Currently Hospitalized: <br> <strong> ${hosp.toLocaleString()} </strong>`;
    }

getData()