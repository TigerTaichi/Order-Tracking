
/* Save as shipment.js
|--------------------------------------------------------------------------
| Global Express Logistics (GEL)
|--------------------------------------------------------------------------
| Shipment Database
|
| Update only:
| - currentStep
| - estimatedDelivery
| - package details
| - event dates/times
|
| Timeline Steps:
|
| 1 = Shipment Accepted
| 2 = Departed Export Facility
| 3 = Arrived Frankfurt Cargo Hub
| 4 = Departed Frankfurt Cargo Hub
| 5 = Arrived Warsaw Customs
| 6 = Processing at Polish Sorting Center
| 7 = In Transit to Szczecin
| 8 = Arrived Szczecin Delivery Depot
| 9 = Out for Delivery
| 10 = Delivered
|
*/

const shipments = {

  "GEL20267348A": {

    trackingNumber: "GEL20267348A",

    currentStep: 2,

    estimatedDelivery: "July 12, 2026 by 8:00 PM",

    weight: "2.5 kg",

    service: "Priority Express",

    origin: "Los Angeles, USA",

    destination: "Szczecin, Poland",

    route: [
      "Los Angeles",
      "Frankfurt",
      "Warsaw",
      "Polish Sorting Center",
      "Szczecin Delivery Depot",
      "Recipient"
    ],

    events: [

      {
        title: "Shipment Accepted",
        location: "Los Angeles, USA",
        date: "June 25, 2026",
        time: "09:14 AM"
      },

      {
        title: "Departed Export Facility",
        location: "Los Angeles International Airport",
        date: "June 25, 2026",
        time: "11:42 PM"
      },

      {
        title: "Arrived Frankfurt Cargo Hub",
        location: "Frankfurt, Germany"
      },

      {
        title: "Departed Frankfurt Cargo Hub",
        location: "Frankfurt, Germany"
      },

      {
        title: "Arrived Warsaw Customs",
        location: "Warsaw, Poland"
      },

      {
        title: "Processing at Polish Sorting Center",
        location: "Warsaw Logistics Center"
      },

      {
        title: "In Transit to Szczecin",
        location: "Poland"
      },

      {
        title: "Arrived Szczecin Delivery Depot",
        location: "Szczecin, Poland"
      },

      {
        title: "Out for Delivery",
        location: "Szczecin, Poland"
      },

      {
        title: "Delivered",
        location: "Recipient Address"
      }

    ]

  },

  "GEL20264821A": {

    trackingNumber: "GEL20264821A",

    currentStep: 5,

    estimatedDelivery: "July 5, 2026 by 8:00 PM",

    weight: "4.1 kg",

    service: "Priority Express",

    origin: "Los Angeles, USA",

    destination: "Szczecin, Poland",

    route: [
      "Los Angeles",
      "Frankfurt",
      "Warsaw",
      "Polish Sorting Center",
      "Szczecin Delivery Depot",
      "Recipient"
    ],

    events: [

      {
        title: "Shipment Accepted",
        location: "Los Angeles, USA",
        date: "June 20, 2026",
        time: "08:00 AM"
      },

      {
        title: "Departed Export Facility",
        location: "Los Angeles International Airport",
        date: "June 20, 2026",
        time: "09:15 PM"
      },

      {
        title: "Arrived Frankfurt Cargo Hub",
        location: "Frankfurt, Germany",
        date: "June 22, 2026",
        time: "07:30 AM"
      },

      {
        title: "Departed Frankfurt Cargo Hub",
        location: "Frankfurt, Germany",
        date: "June 22, 2026",
        time: "03:10 PM"
      },

      {
        title: "Arrived Warsaw Customs",
        location: "Warsaw, Poland",
        date: "June 23, 2026",
        time: "09:50 AM"
      },

      {
        title: "Processing at Polish Sorting Center",
        location: "Warsaw Logistics Center"
      },

      {
        title: "In Transit to Szczecin",
        location: "Poland"
      },

      {
        title: "Arrived Szczecin Delivery Depot",
        location: "Szczecin, Poland"
      },

      {
        title: "Out for Delivery",
        location: "Szczecin, Poland"
      },

      {
        title: "Delivered",
        location: "Recipient Address"
      }

    ]

  }

};

/*
//Was later added so ask to know exactly where

Object.values(shipments)
.forEach(validateShipment);
*/