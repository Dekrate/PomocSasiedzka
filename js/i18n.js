const i18n = {
  currentLang: 'pl',

  dict: {
    // App
    'app.name': { pl: 'PomocSąsiedzka', en: 'NeighborHelp' },
    'app.tagline': { pl: 'Pomagajmy sobie nawzajem', en: "Let's help each other" },

    // Splash
    'splash.subtitle': { pl: 'Aplikacja łączy seniorów z ochotnikami w Twojej okolicy', en: 'An app connecting seniors with volunteers in your neighborhood' },
    'splash.start': { pl: 'Rozpocznij', en: 'Get Started' },

    // Language Selection
    'lang.title': { pl: 'Wybierz język', en: 'Choose language' },
    'lang.pl': { pl: 'Polski', en: 'Polish' },
    'lang.en': { pl: 'Angielski', en: 'English' },
    'lang.continue': { pl: 'Kontynuuj', en: 'Continue' },
    'lang.select': { pl: 'Wybierz język aplikacji', en: 'Select app language' },

    // Role Selection
    'role.title': { pl: 'Kim jesteś?', en: 'Who are you?' },
    'role.subtitle': { pl: 'Wybierz swoją rolę w aplikacji', en: 'Choose your role in the app' },
    'role.senior': { pl: 'Senior / Potrzebuję pomocy', en: 'Senior / I need help' },
    'role.senior.desc': { pl: 'Prosty interfejs z dużymi przyciskami', en: 'Simple interface with large buttons' },
    'role.volunteer': { pl: 'Ochotnik / Chcę pomagać', en: 'Volunteer / I want to help' },
    'role.volunteer.desc': { pl: 'Pomagaj przy okazji swojej trasy', en: 'Help along your route' },

    // Senior Home
    'senior.greeting.morning': { pl: 'Dzień dobry, Zofio!', en: 'Good morning, Zofia!' },
    'senior.greeting.afternoon': { pl: 'Dzień dobry, Zofio!', en: 'Good afternoon, Zofia!' },
    'senior.greeting.evening': { pl: 'Dobry wieczór, Zofio!', en: 'Good evening, Zofia!' },
    'senior.location': { pl: 'Poznań, Wilda', en: 'Poznań, Wilda' },
    'senior.need_help': { pl: 'Potrzebuję pomocy', en: 'I need help' },
    'senior.need_help.desc': { pl: 'Znajdź ochotnika w pobliżu', en: 'Find a volunteer nearby' },
    'senior.emergency': { pl: 'Nagła sytuacja', en: 'Emergency' },
    'senior.emergency.desc': { pl: 'Wezwij natychmiastową pomoc', en: 'Call for immediate help' },
    'senior.volunteers_nearby': { pl: 'ochotników w Twojej okolicy', en: 'volunteers nearby' },

    // Task Categories
    'tasks.title': { pl: 'Wybierz zadanie', en: 'Choose task' },
    'tasks.subtitle': { pl: 'Dotknij, aby wybrać rodzaj pomocy', en: 'Tap to choose help type' },
    'tasks.tv': { pl: 'Telewizor', en: 'TV' },
    'tasks.tv.desc': { pl: 'Zmiana kanału, głośność', en: 'Change channel, volume' },
    'tasks.tv.time': { pl: '10 min', en: '10 min' },
    'tasks.phone': { pl: 'Telefon', en: 'Phone' },
    'tasks.phone.desc': { pl: 'Konfiguracja, problemy', en: 'Setup, issues' },
    'tasks.phone.time': { pl: '10 min', en: '10 min' },
    'tasks.groceries': { pl: 'Zakupy', en: 'Groceries' },
    'tasks.groceries.desc': { pl: 'Przynieś zakupy', en: 'Bring groceries' },
    'tasks.groceries.time': { pl: '15 min', en: '15 min' },
    'tasks.repair': { pl: 'Naprawa', en: 'Repair' },
    'tasks.repair.desc': { pl: 'Żarówka, uszczelka', en: 'Light bulb, seal' },
    'tasks.repair.time': { pl: '15 min', en: '15 min' },
    'tasks.documents': { pl: 'Dokumenty', en: 'Documents' },
    'tasks.documents.desc': { pl: 'Przeczytaj, wypełnij', en: 'Read, fill in' },
    'tasks.documents.time': { pl: '20 min', en: '20 min' },
    'tasks.company': { pl: 'Towarzystwo', en: 'Company' },
    'tasks.company.desc': { pl: 'Herbata i rozmowa', en: 'Tea and conversation' },
    'tasks.company.time': { pl: '20 min', en: '20 min' },
    'tasks.confirm': { pl: 'Potwierdź', en: 'Confirm' },
    'tasks.selected': { pl: 'Wybrano', en: 'Selected' },
    'tasks.please_select': { pl: 'Wybierz zadanie', en: 'Please select a task' },

    // Task Confirmation
    'confirm.title': { pl: 'Zgłoszono pomoc!', en: 'Help requested!' },
    'confirm.volunteer_coming': { pl: 'Ochotnik w drodze', en: 'Volunteer on the way' },
    'confirm.arrival': { pl: 'Czas przybycia: ok. 8 minut', en: 'Arrival: approx. 8 min' },
    'confirm.location': { pl: 'Lokalizacja: Osiedle Kosmonautów 5', en: 'Location: Osiedle Kosmonautów 5' },
    'confirm.task_label': { pl: 'Zadanie', en: 'Task' },
    'confirm.cancel': { pl: 'Anuluj zgłoszenie', en: 'Cancel request' },
    'confirm.waiting': { pl: 'Jestem w domu, czekam', en: "I'm home, waiting" },
    'confirm.arrived': { pl: '🧑 Ochotnik jest w drodze...', en: '🧑 Volunteer is on the way...' },
    'confirm.arrived_btn': { pl: 'Ochotnik dotarł', en: 'Volunteer arrived' },

    // Volunteer info
    'volunteer.name': { pl: 'Mateusz', en: 'Mateusz' },
    'volunteer.full_name': { pl: 'Mateusz Nowak', en: 'Mateusz Nowak' },
    'volunteer.age': { pl: '31 lat', en: '31 years' },
    'volunteer.rating': { pl: 'Ocena', en: 'Rating' },
    'volunteer.verified': { pl: 'Zweryfikowany', en: 'Verified' },
    'volunteer.helped_count': { pl: 'Pomógł', en: 'Helped' },
    'volunteer.helped_label': { pl: 'razy', en: 'times' },
    'volunteer.lives_alone': { pl: 'Mieszka sama', en: 'Lives alone' },
    'volunteer.tasks_done': { pl: 'zadań wykonanych przez ochotników', en: 'tasks done by volunteers' },

    // Cancel
    'cancel.title': { pl: 'Zgłoszenie anulowane', en: 'Request cancelled' },
    'cancel.text': { pl: 'Możesz zawsze poprosić o pomoc ponownie', en: 'You can always ask for help again' },
    'cancel.try_again': { pl: 'Spróbuj ponownie', en: 'Try again' },
    'cancel.back_home': { pl: 'Wróć do strony głównej', en: 'Back to home' },

    // Emergency
    'emergency.title': { pl: 'Potrzebuję natychmiastowej pomocy!', en: 'I need immediate help!' },
    'emergency.ambulance': { pl: 'Wezwij pogotowie (112)', en: 'Call ambulance (112)' },
    'emergency.ambulance.desc': { pl: 'Natychmiastowe połączenie z służbami', en: 'Immediate call to emergency services' },
    'emergency.family': { pl: 'Powiadom rodzinę', en: 'Notify family' },
    'emergency.family.desc': { pl: 'Wyślij SMS z lokalizacją do bliskich', en: 'Send SMS with location to family' },
    'emergency.volunteers': { pl: 'Alert do ochotników', en: 'Alert volunteers' },
    'emergency.volunteers.desc': { pl: 'Wyślij alarm do wszystkich ochotników w okolicy', en: 'Send alert to all nearby volunteers' },
    'emergency.back': { pl: 'Wróć', en: 'Back' },

    // Emergency Confirmation
    'emergency.confirm.title': { pl: 'WEZWANO POMOC!', en: 'HELP IS COMING!' },
    'emergency.confirm.ambulance': { pl: 'Służby ratunkowe zostały powiadomione', en: 'Emergency services have been notified' },
    'emergency.confirm.family': { pl: 'Twoja rodzina została powiadomiona', en: 'Your family has been notified' },
    'emergency.confirm.volunteers': { pl: 'Ochotnicy zostali zaalarmowani', en: 'Volunteers have been alerted' },
    'emergency.confirm.arrival': { pl: 'ok. 10 minut', en: 'approx. 10 minutes' },
    'emergency.confirm.location_shared': { pl: 'Twoja lokalizacja została udostępniona', en: 'Your location has been shared' },
    'emergency.confirm.stay': { pl: 'Pozostań na miejscu', en: 'Stay where you are' },
    'emergency.confirm.ok': { pl: 'ROZUMIEM', en: 'UNDERSTAND' },

    // Volunteer Home (Map)
    'volunteer.nearby_tasks': { pl: 'Zadania w pobliżu', en: 'Nearby Tasks' },
    'volunteer.no_tasks': { pl: 'Brak zadań w okolicy', en: 'No tasks nearby' },
    'volunteer.no_tasks.desc': { pl: 'Sprawdź później lub rozszerz obszar poszukiwań', en: 'Check later or expand your search area' },
    'volunteer.accept': { pl: 'Pomogę!', en: "I'll help!" },
    'volunteer.reject': { pl: 'Nie teraz', en: 'Not now' },

    // Task Distance
    'task.distance.1': { pl: '150m • 2 min spacerem', en: '150m • 2 min walk' },
    'task.distance.2': { pl: '300m • 4 min spacerem', en: '300m • 4 min walk' },
    'task.distance.3': { pl: '450m • 6 min spacerem', en: '450m • 6 min walk' },

    // Task durations
    'task.duration.10': { pl: 'ok. 10 minut', en: 'approx. 10 min' },
    'task.duration.15': { pl: 'ok. 15 minut', en: 'approx. 15 min' },
    'task.duration.20': { pl: 'ok. 20 minut', en: 'approx. 20 min' },

    // Tags
    'tag.easy': { pl: 'Proste', en: 'Easy' },
    'tag.medium': { pl: 'Średnie', en: 'Medium' },
    'tag.at_home': { pl: 'W domu', en: 'At home' },
    'tag.tools': { pl: 'Wymaga narzędzi', en: 'Needs tools' },
    'tag.urgent': { pl: 'PILNE!', en: 'URGENT!' },

    // Task cards on volunteer side
    'task.card1.title': { pl: 'Zmień kanał w telewizorze', en: 'Change TV channel' },
    'task.card1.senior': { pl: 'Zofia K. • 72 lata', en: 'Zofia K. • 72 years' },
    'task.card2.title': { pl: 'Przynieś zakupy z Biedronki', en: 'Bring groceries from Biedronka' },
    'task.card2.senior': { pl: 'Jan W. • 78 lat', en: 'Jan W. • 78 years' },
    'task.card3.title': { pl: 'Naprawa klamki w drzwiach', en: 'Fix door handle' },
    'task.card3.senior': { pl: 'Helena M. • 70 lat', en: 'Helena M. • 70 years' },

    // Task Detail
    'detail.title': { pl: 'Szczegóły zadania', en: 'Task Details' },
    'detail.time_label': { pl: 'Czas', en: 'Time' },
    'detail.distance_label': { pl: 'Dystans', en: 'Distance' },
    'detail.location_label': { pl: 'Lokalizacja', en: 'Location' },
    'detail.location_full': { pl: 'Osiedle Kosmonautów 5/12, Wilda', en: 'Osiedle Kosmonautów 5/12, Wilda' },
    'detail.task_desc': { pl: 'Telewizor przestał działać po wczorajszej burzy. Ekran jest czarny, pilot nie reaguje. Proszę o pomoc w uruchomieniu.', en: 'The TV stopped working after yesterday\'s storm. Screen is black, remote not responding. Please help me turn it on.' },
    'detail.accept': { pl: 'Potwierdzam pomoc!', en: "I'll help!" },
    'detail.decline': { pl: 'Nie teraz', en: 'Not now' },
    'detail.senior_name': { pl: 'Zofia Kowalska, 72 lata', en: 'Zofia Kowalska, 72 years' },
    'detail.verified_profile': { pl: 'Zweryfikowany profil', en: 'Verified profile' },
    'detail.senior_lives_alone': { pl: 'Mieszka sama', en: 'Lives alone' },
    'detail.tasks_completed': { pl: 'zadań wykonanych przez ochotników', en: 'tasks done by volunteers' },

    // Task Accepted
    'accepted.title': { pl: 'Zadanie przyjęte!', en: 'Task accepted!' },
    'accepted.subtitle': { pl: 'Idziesz pomóc Zofii K.', en: "You're going to help Zofia K." },
    'accepted.summary': { pl: 'Zmiana kanału w TV • 150m • ok. 10 min', en: 'Change TV channel • 150m • approx. 10 min' },
    'accepted.turn': { pl: 'Skręć w lewo w Osiedle Kosmonautów', en: 'Turn left onto Osiedle Kosmonautów' },
    'accepted.destination': { pl: 'Wejście B, 3 piętro, mieszkanie 12', en: 'Entrance B, 3rd floor, apartment 12' },
    'accepted.start_nav': { pl: 'Rozpocznij nawigację', en: 'Start navigation' },
    'accepted.arrived_btn': { pl: 'Dotarłem na miejsce!', en: "I've arrived!" },
    'accepted.start_task': { pl: 'Rozpocznij zadanie', en: 'Start task' },
    'accepted.task_complete_btn': { pl: 'Zadanie wykonane!', en: 'Task complete!' },

    // Post-Task Summary (Volunteer)
    'volunteer_summary.title': { pl: 'Zadanie wykonane!', en: 'Task completed!' },
    'volunteer_summary.helped': { pl: 'Pomogłeś Zofii Kowalskiej', en: 'You helped Zofia Kowalska' },
    'volunteer_summary.task': { pl: 'Zadanie: Zmiana kanału w telewizorze', en: 'Task: Change TV channel' },
    'volunteer_summary.time': { pl: 'Czas pomocy: 8 minut', en: 'Help time: 8 minutes' },
    'volunteer_summary.saved': { pl: 'Oszczędzono Zofii: 2 godziny czekania', en: 'Saved Zofia: 2 hours of waiting' },
    'volunteer_summary.satisfaction': { pl: 'Zadowolenie', en: 'Satisfaction' },
    'volunteer_summary.see_impact': { pl: 'Zobacz swój wpływ', en: 'See your impact' },
    'volunteer_summary.back_map': { pl: 'Wróć do mapy', en: 'Back to map' },

    // Post-Help Summary (Senior)
    'senior_summary.title': { pl: 'Dziękujemy!', en: 'Thank you!' },
    'senior_summary.helped_by': { pl: 'pomógł Ci dzisiaj', en: 'helped you today' },
    'senior_summary.rate_help': { pl: 'Jak oceniasz pomoc?', en: 'How do you rate the help?' },
    'senior_summary.problem_solved': { pl: 'Czy problem został rozwiązany?', en: 'Was the problem solved?' },
    'senior_summary.solved_yes': { pl: 'Tak, wszystko działa', en: 'Yes, everything works' },
    'senior_summary.solved_no': { pl: 'Nie, potrzebuję więcej pomocy', en: 'No, I need more help' },
    'senior_summary.comment': { pl: 'Dodaj komentarz (opcjonalnie)', en: 'Add a comment (optional)' },
    'senior_summary.submit': { pl: 'Wyślij ocenę', en: 'Submit rating' },
    'senior_summary.back_home': { pl: 'Wróć do strony głównej', en: 'Back to home' },

    // Impact Dashboard
    'impact.title': { pl: 'Mój wpływ', en: 'My Impact' },
    'impact.people_helped': { pl: 'osób którym pomogłeś', en: 'people you helped' },
    'impact.this_month': { pl: 'Łącznie w tym miesiącu', en: 'Total this month' },
    'impact.time_saved': { pl: 'Oszczędzonego czasu', en: 'Time saved' },
    'impact.tasks_done': { pl: 'Wykonanych zadań', en: 'Tasks completed' },
    'impact.avg_rating': { pl: 'Średnia ocena', en: 'Average rating' },
    'impact.regular_seniors': { pl: 'Stałych podopiecznych', en: 'Regular seniors' },
    'impact.share': { pl: 'Podziel się swoim wpływem', en: 'Share your impact' },

    // My Tasks List
    'mytasks.title': { pl: 'Moje zadania', en: 'My Tasks' },
    'mytasks.active': { pl: 'Aktywne', en: 'Active' },
    'mytasks.history': { pl: 'Historia', en: 'History' },
    'mytasks.on_way': { pl: 'W drodze...', en: 'On the way...' },
    'mytasks.show_route': { pl: 'Pokaż trasę', en: 'Show route' },
    'mytasks.completed_2h': { pl: 'Wykonane 2h temu', en: 'Completed 2h ago' },
    'mytasks.completed_yesterday': { pl: 'Wykonane wczoraj', en: 'Completed yesterday' },

    // Bottom Navigation
    'nav.map': { pl: 'Mapa', en: 'Map' },
    'nav.tasks': { pl: 'Zadania', en: 'Tasks' },
    'nav.impact': { pl: 'Wpływ', en: 'Impact' },
    'nav.profile': { pl: 'Profil', en: 'Profile' },
    'nav.home': { pl: 'Strona główna', en: 'Home' },

    // Common
    'common.age_years': { pl: 'lat', en: 'years' },
    'common.minutes': { pl: 'min', en: 'min' },
    'common.hours': { pl: 'h', en: 'h' },
    'common.back': { pl: 'Wstecz', en: 'Back' },
    'common.loading': { pl: 'Ładowanie...', en: 'Loading...' },
    'common.error': { pl: 'Błąd', en: 'Error' },
    'common.ok': { pl: 'OK', en: 'OK' },

    // Time labels
    'time.now': { pl: 'Teraz', en: 'Now' },
    'time.min_ago': { pl: 'min temu', en: 'min ago' },
    'time.hours_ago': { pl: 'godz. temu', en: 'hours ago' },

    // Senior Profile
    'profile.title': { pl: 'Mój Profil', en: 'My Profile' },
    'profile.memberSince': { pl: 'Członek od 2024', en: 'Member since 2024' },
    'profile.helpReceived': { pl: 'Pomoc otrzymana: 12 razy', en: 'Help received: 12 times' },
    'profile.timeSaved': { pl: 'Czas zaoszczędzony: 8h', en: 'Time saved: 8h' },
    'profile.bio': { pl: 'Zofia jest emerytowaną nauczycielką, która mieszka sama w swoim mieszkaniu na Osiedlu Zielonym. Uwielbia czytać książki, rozwiązywać krzyżówki i pić herbatę z sąsiadami. Od 2024 roku korzysta z PomocSąsiedzkiej, aby znaleźć pomoc w codziennych sprawach.', en: 'Zofia is a retired teacher who lives alone in her apartment in Osiedle Zielone. She loves reading books, solving crosswords, and drinking tea with neighbors. Since 2024, she has been using NeighborHelp to find help with everyday tasks.' },
    'profile.badge1': { pl: '⭐ Ulubieniec sąsiadów', en: '⭐ Neighborhood favorite' },
    'profile.badge2': { pl: '☕ Zawsze uśmiechnięta', en: '☕ Always smiling' },
    'profile.age': { pl: 'Wiek', en: 'Age' },
    'profile.location': { pl: 'Lokalizacja', en: 'Location' },
    'profile.years': { pl: 'lat', en: 'years' },
    'profile.view_profile': { pl: 'Mój profil', en: 'My profile' }
  },

  translate(key) {
    const entry = this.dict[key];
    if (!entry) return key;
    return entry[this.currentLang] || key;
  }
};

function __(key) {
  return i18n.translate(key);
}
