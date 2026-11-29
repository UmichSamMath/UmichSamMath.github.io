// Automatically displays upcoming events when they are within a week of occurring and makes them disappear after they are over.
// Uses output from "Calendar Events Information for Website", which can be updated by selecting "Import Calendar" >> "Import".
// Then the spreadsheet needs to be exported as a csv file, then converted from csv to JSON.

let SAMevents = [
  {
    "Title": "Mentorship Cookie Decorating Event",
    "Description": "",
    "Location": "NUB 1552",
    "Date": "December 1",
    "StartTimeStr": "7:00",
    "EndTimeStr": "8:30",
    "AmPm": "PM",
    "DayofWeek": "Tuesday",
    "StartTime": "2026-12-01T19:00",
    "EndTime": "2026-12-01T20:30"
  },
  {
    "Title": "DEI Event with Ezra Penland",
    "Description": "This is a new event this year! Recruiters from Ezra Penland Actuarial Recruitment will share their insights on the role of DEI and inclusion initiatives in the actuarial industry. They will also be open to a Q&A at the end.",
    "Location": "",
    "Date": "December 2",
    "StartTimeStr": "6:00",
    "EndTimeStr": "7:00",
    "AmPm": "PM",
    "DayofWeek": "Wednesday",
    "StartTime": "2026-12-02T18:00",
    "EndTime": "2026-12-02T19:00"
  },
  {
    "Title": "Winter Mass Meeting",
    "Description": "",
    "Location": "",
    "Date": "January 19",
    "StartTimeStr": "7:00",
    "EndTimeStr": "8:00",
    "AmPm": "PM",
    "DayofWeek": "Tuesday",
    "StartTime": "2027-01-19T19:00",
    "EndTime": "2027-01-19T20:00"
  },
  {
    "Title": "Winter Welcome",
    "Description": "",
    "Location": "",
    "Date": "January 20",
    "StartTimeStr": "6:00",
    "EndTimeStr": "8:00",
    "AmPm": "PM",
    "DayofWeek": "Wednesday",
    "StartTime": "2027-01-20T18:00",
    "EndTime": "2027-01-20T20:00"
  },
  {
    "Title": "Mentorship Euchre Tournament",
    "Description": "",
    "Location": "",
    "Date": "January 28",
    "StartTimeStr": "7:00",
    "EndTimeStr": "9:00",
    "AmPm": "PM",
    "DayofWeek": "Thursday",
    "StartTime": "2027-01-28T19:00",
    "EndTime": "2027-01-28T21:00"
  },
  {
    "Title": "Mentorship Ice Skating",
    "Description": "",
    "Location": "",
    "Date": "January 31",
    "StartTimeStr": "1:30",
    "EndTimeStr": "3:30",
    "AmPm": "PM",
    "DayofWeek": "Sunday",
    "StartTime": "2027-01-31T13:30",
    "EndTime": "2027-01-31T15:30"
  },
  {
    "Title": "Excel Workshop",
    "Description": "",
    "Location": "",
    "Date": "February 9",
    "StartTimeStr": "6:00",
    "EndTimeStr": "8:00",
    "AmPm": "PM",
    "DayofWeek": "Tuesday",
    "StartTime": "2027-02-09T18:00",
    "EndTime": "2027-02-09T20:00"
  },
  {
    "Title": "Mentorship Event",
    "Description": "",
    "Location": "",
    "Date": "February 17",
    "StartTimeStr": "7:00",
    "EndTimeStr": "8:30",
    "AmPm": "PM",
    "DayofWeek": "Wednesday",
    "StartTime": "2027-02-17T19:00",
    "EndTime": "2027-02-17T20:30"
  },
  {
    "Title": "Board Elections Workshop",
    "Description": "",
    "Location": "",
    "Date": "March 24",
    "StartTimeStr": "6:00",
    "EndTimeStr": "7:00",
    "AmPm": "PM",
    "DayofWeek": "Wednesday",
    "StartTime": "2027-03-24T18:00",
    "EndTime": "2027-03-24T19:00"
  },
  {
    "Title": "Board Elections",
    "Description": "",
    "Location": "",
    "Date": "April 7",
    "StartTimeStr": "6:00",
    "EndTimeStr": "8:00",
    "AmPm": "PM",
    "DayofWeek": "Wednesday",
    "StartTime": "2027-04-07T18:00",
    "EndTime": "2027-04-07T20:00"
  },
  {
    "Title": "Mentorship Field Day",
    "Description": "",
    "Location": "",
    "Date": "April 10",
    "StartTimeStr": "11:00",
    "EndTimeStr": "2:00",
    "AmPm": "PM",
    "DayofWeek": "Saturday",
    "StartTime": "2027-04-10T11:00",
    "EndTime": "2027-04-10T14:00"
  },
  {
    "Title": "Senior Send-Off Party",
    "Description": "",
    "Location": "",
    "Date": "April 17",
    "StartTimeStr": "8:00",
    "EndTimeStr": "12:00",
    "AmPm": "AM",
    "DayofWeek": "Saturday",
    "StartTime": "2027-04-17T20:00",
    "EndTime": "2027-04-18T00:00"
  }
];

// Sanitize description strings
function sanitizeDescription(desc) {
  if (!desc) return "";
  desc = desc.replace(/target=_blank/gi, 'target="_blank"');
  desc = desc.replace(/javascript:/gi, '');
  return desc;
}

// Create event cards
function populateEvents() {
  const resultDiv = document.getElementById("calendar");
  const currDate = new Date();

  SAMevents.forEach(c => {
    const startShowDate = new Date(c.StartTime);
    startShowDate.setDate(startShowDate.getDate() - 7);
    const endShowDate = new Date(c.EndTime);

    c.Description = sanitizeDescription(c.Description);

    if (startShowDate <= currDate && currDate <= endShowDate) {
      resultDiv.innerHTML += `
        <article class="sam-event">
          <div class="sam-event-head">
            <span class="sam-event-dow">${c.DayofWeek}</span>
            <span>${c.Date}</span>
          </div>
          <div class="sam-event-body">
            <h3 class="sam-event-title">${c.Title}</h3>
            <p class="sam-event-meta">${c.StartTimeStr} – ${c.EndTimeStr} ${c.AmPm}</p>
            ${
              c.Location && c.Location.trim() !== ""
                ? `<p class="sam-event-meta">${c.Location}</p>` : ""
            }
            ${
              c.Description || c.RSVP
                ? `<div class="sam-event-desc">
                     ${c.Description ? `<p>${c.Description}</p>` : ""}
                     ${
                       c.RSVP
                         ? `<a href="${c.RSVP}" target="_blank" class="sam-btn sam-btn-maize mt-3">
                              RSVP <span class="underline">Here</span>
                            </a>` : ""
                     }
                   </div>` : ""
            }
          </div>
        </article>
      `;
    }
  });

  if (resultDiv.children.length === 0) {
    resultDiv.innerHTML = `
      <p class="sm:col-span-2 lg:col-span-3 text-center text-lg text-[var(--slate)]">
        No events in the next week. Check the <a href="calendar.html" class="text-[var(--um-blue-light)] underline font-semibold">full calendar</a> for what's coming up!
      </p>`;
  }
}

populateEvents();
