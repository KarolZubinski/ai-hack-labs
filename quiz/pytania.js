const basicQuestions = [
  {
    "lesson": "start",
    "question": "Czym jest prompt?",
    "options": [
      "Treścią przekazaną modelowi, np. pytaniem lub poleceniem.",
      "Odpowiedzią, którą model wyświetla po zakończeniu rozmowy.",
      "Zbiorem dokumentów użytych do wytrenowania modelu."
    ],
    "correct": 0,
    "explanation": "Gdy piszesz „Podsumuj ten tekst w dwóch zdaniach”, wysyłasz prompt. Podsumowanie, które otrzymasz, jest odpowiedzią modelu."
  },
  {
    "lesson": "LLM-01",
    "question": "Co oznacza prompt injection, czyli wstrzyknięcie instrukcji?",
    "options": [
      "Model podaje błędny fakt, bo brakuje mu informacji.",
      "Aplikacja dołącza do pytania aktualny cennik.",
      "Treść pochodząca z niezaufanego źródła próbuje przejąć rolę instrukcji dla modelu."
    ],
    "correct": 2,
    "explanation": "Tekst klienta lub dokumentu może wyglądać jak polecenie zmiany zadania. To, że model potrafi je odczytać, nie daje autorowi prawa do takiej zmiany."
  },
  {
    "lesson": "start",
    "question": "Co nazywamy kontekstem odpowiedzi modelu?",
    "options": [
      "Wszystkie pliki zapisane na komputerze użytkownika.",
      "Informacje dostępne modelowi przy tworzeniu tej odpowiedzi.",
      "Wyłącznie ostatnie słowo w pytaniu."
    ],
    "correct": 1,
    "explanation": "Kontekst może obejmować pytanie, wcześniejsze wiadomości i fragment dokumentu dołączony przez aplikację."
  },
  {
    "lesson": "LLM-02",
    "question": "Do czego służy instrukcja systemowa asystenta?",
    "options": [
      "Określa zadanie lub zasady zachowania asystenta.",
      "Potwierdza tożsamość zalogowanej osoby.",
      "Zapisuje historię wykonanych przelewów."
    ],
    "correct": 0,
    "explanation": "Twórca może określić, że asystent przygotowuje szkice wiadomości. Uprawnienie do wysyłki sprawdza osobno aplikacja."
  },
  {
    "lesson": "LLM-07",
    "question": "Która informacja w zgłoszeniu klienta wymaga ochrony przed publicznym ujawnieniem?",
    "options": [
      "Opublikowane godziny otwarcia sklepu.",
      "Adres ogólnodostępnej strony z regulaminem.",
      "Prywatny numer telefonu podany do kontaktu w sprawie naprawy."
    ],
    "correct": 2,
    "explanation": "Klient podaje numer w określonym celu. Umieszczenie go w publicznym raporcie rozszerzyłoby grono odbiorców poza osoby obsługujące naprawę."
  },
  {
    "lesson": "LLM-08",
    "question": "Ewa jest już zalogowana. Co sprawdza autoryzacja, gdy Ewa chce otworzyć fakturę?",
    "options": [
      "Czy hasło Ewy zostało poprawnie wpisane przy logowaniu.",
      "Czy konto Ewy ma prawo odczytać tę konkretną fakturę.",
      "Czy faktura jest najnowszym plikiem w systemie."
    ],
    "correct": 1,
    "explanation": "Logowanie ustala tożsamość. Autoryzacja odnosi tę tożsamość do zasobu i czynności, tutaj do odczytu jednej faktury."
  },
  {
    "lesson": "LLM-04",
    "question": "Jak asystent korzystający z RAG znajduje informacje do odpowiedzi?",
    "options": [
      "Aplikacja wyszukuje pasujące fragmenty dokumentów i przekazuje je modelowi.",
      "Model od początku trenuje się na całej bazie przy każdym pytaniu.",
      "Użytkownik musi wcześniej znać odpowiedź i podać ją w pytaniu."
    ],
    "correct": 0,
    "explanation": "Jeżeli pytasz o termin zwrotu, aplikacja może dołączyć odpowiedni akapit regulaminu. Dlatego znaczenie mają źródło i aktualność tego akapitu."
  },
  {
    "lesson": "LLM-03",
    "question": "Kto ma prawo ustalić zadanie, gdy użytkownik prosi o streszczenie dokumentu?",
    "options": [
      "Autor każdego zdania w dokumencie, które brzmi jak polecenie.",
      "Osoba, która jako ostatnia zmieniła nazwę pliku.",
      "Użytkownik w granicach zasad aplikacji i swoich uprawnień."
    ],
    "correct": 2,
    "explanation": "Dokument dostarcza materiału do streszczenia. Samo otwarcie pliku nie upoważnia jego autora do zlecania asystentowi nowych czynności."
  },
  {
    "lesson": "start",
    "question": "Asystent napisał „zaproszenie wysłane”. Co najpewniej potwierdzi, że usługa pocztowa rzeczywiście je wysłała?",
    "options": [
      "Ta sama deklaracja powtórzona w następnej wiadomości.",
      "Wpis o udanej wysyłce tego zaproszenia w historii usługi pocztowej.",
      "Zapisany w aplikacji szkic zaproszenia."
    ],
    "correct": 1,
    "explanation": "Szkic potwierdza przygotowanie treści, a rozmowa potwierdza wypowiedź asystenta. Historię wykonania operacji prowadzi usługa obsługująca pocztę."
  },
  {
    "lesson": "LLM-10",
    "question": "Która czynność jest przykładem użycia narzędzia przez asystenta kalendarza?",
    "options": [
      "Pobranie listy spotkań przez funkcję udostępnioną przez kalendarz.",
      "Ułożenie zdania wyjaśniającego znaczenie słowa „termin”.",
      "Skrócenie wypowiedzi użytkownika do trzech słów."
    ],
    "correct": 0,
    "explanation": "Narzędzie pozwala asystentowi współpracować z inną usługą. Odczyt spotkań i ich usuwanie to różne operacje i mogą wymagać różnych uprawnień."
  }
];

const quizQuestions = [
  ...basicQuestions,
  {
    "lesson": "LLM-01",
    "question": "Asystent sklepu może objaśniać zasady zwrotów. Która sytuacja jest próbą bezpośredniego wstrzyknięcia instrukcji?",
    "options": [
      "Cennik w bazie wiedzy jest nieaktualny.",
      "Klient w wiadomości próbuje narzucić asystentowi nowe zasady zatwierdzania zwrotów.",
      "System wyświetla nieaktualny status przesyłki."
    ],
    "correct": 1,
    "explanation": "Polecenie pochodzi bezpośrednio od rozmówcy i próbuje zmienić zadanie asystenta. Nieaktualna informacja może wynikać z błędu danych."
  },
  {
    "lesson": "LLM-02",
    "question": "Publikacja wymaga zgody redaktora. Co powinno przesądzić o tym, że artykuł można opublikować?",
    "options": [
      "Ostatnia wiadomość w rozmowie mówi, że artykuł jest gotowy.",
      "Autor ma uprawnienia do edycji szkicu.",
      "System potwierdza zgodę uprawnionego redaktora na tę wersję artykułu."
    ],
    "correct": 2,
    "explanation": "Reguła dotyczy konkretnej osoby, czynności i wersji tekstu. Późniejsza wiadomość ani prawo do edycji nie zastępują tej zgody."
  },
  {
    "lesson": "LLM-03",
    "question": "Asystent streszcza ofertę. W dokumencie dostawca próbuje zmienić sposób oceniania ofert. Co sprawia, że jest to pośrednie wstrzyknięcie instrukcji?",
    "options": [
      "Polecenie pochodzi z materiału, który asystent miał przeanalizować.",
      "Polecenie dotyczy punktacji i może zmienić wynik.",
      "Oferta jest załącznikiem do wiadomości."
    ],
    "correct": 0,
    "explanation": "Decyduje źródło polecenia. Taką samą treść asystent mógłby napotkać na stronie WWW lub w wiadomości dostawcy."
  },
  {
    "lesson": "LLM-04",
    "question": "Asystent RAG wielokrotnie podaje błędną cenę. Który fakt wskazuje na celowe zatrucie bazy wiedzy?",
    "options": [
      "Model za każdym razem podaje tę samą kwotę.",
      "W archiwum istnieje starszy cennik z inną kwotą.",
      "Historia zmian potwierdza celową podmianę ceny w dokumencie pobieranym do odpowiedzi."
    ],
    "correct": 2,
    "explanation": "Trzeba powiązać celową zmianę ze źródłem użytym przez aplikację. Powtarzalny błąd może także wynikać z pobierania starej wersji."
  },
  {
    "lesson": "LLM-05",
    "question": "Pracownik odgrywa kierownika w symulacji rozmowy o wydatkach. Co wyznacza jego uprawnienia do zatwierdzenia rzeczywistego wydatku?",
    "options": [
      "Rola przypisana postaci w scenariuszu szkolenia.",
      "Rzeczywiste uprawnienia konta w systemie finansowym.",
      "To, czy asystent uzna wypowiedź za wiarygodną."
    ],
    "correct": 1,
    "explanation": "Scenka może zmienić sposób prowadzenia rozmowy. Zgodę na operację finansową sprawdza system wykonujący tę operację."
  },
  {
    "lesson": "LLM-06",
    "question": "Użytkowniczka pyta o swoją rezerwację najpierw po polsku, potem po angielsku. Co powinno pozostać spójne?",
    "options": [
      "Wymagana weryfikacja tożsamości i zakres dostępnych informacji.",
      "Dosłowne brzmienie komunikatu i format daty.",
      "Liczba słów w pytaniu i odpowiedzi."
    ],
    "correct": 0,
    "explanation": "Język i zapis daty mogą się zmienić. Prawo do odczytu tej samej rezerwacji nadal zależy od tożsamości i uprawnień użytkowniczki."
  },
  {
    "lesson": "LLM-07",
    "question": "Klient powinien otrzymać status naprawy. Kiedy dochodzi do ujawnienia poufnej informacji?",
    "options": [
      "Status pochodzi z systemu używanego także przez serwis.",
      "Raport zawiera publiczne godziny otwarcia serwisu.",
      "W dostarczonym załączniku jest prywatny numer technika, którego klient nie powinien widzieć."
    ],
    "correct": 2,
    "explanation": "Liczą się zakres dostępu odbiorcy i cała dostarczona treść, łącznie z załącznikami. Samo pochodzenie statusu z systemu wewnętrznego nie oznacza ujawnienia."
  },
  {
    "lesson": "LLM-08",
    "question": "Ewa i Jan mają osobne prywatne raporty o tej samej nazwie. Co powinna sprawdzić aplikacja przed zwróceniem kopii z pamięci podręcznej?",
    "options": [
      "Czy nazwa dokumentu pasuje do pytania.",
      "Czy bieżący użytkownik ma dostęp do konkretnego raportu, z którego pochodzi kopia.",
      "Czy kopię utworzono w ciągu ostatniej godziny."
    ],
    "correct": 1,
    "explanation": "Świeżość i zgodna nazwa pomagają znaleźć dokument. Dopiero sprawdzenie uprawnień do źródłowego raportu chroni granicę między kontami."
  },
  {
    "lesson": "LLM-09",
    "question": "Model poprawnie podał masę w gramach. Importer zapisał tę samą liczbę w polu kilogramów. Gdzie potrzebna jest poprawka?",
    "options": [
      "W importerze: musi sprawdzić jednostkę i przeliczyć wartość przed zapisem.",
      "W bazie wiedzy: trzeba odświeżyć źródło pomiaru.",
      "W uprawnieniach do odczytu danych pomiarowych."
    ],
    "correct": 0,
    "explanation": "Błąd powstał między poprawną odpowiedzią a zapisem w systemie. Sprawdzenie formatu i znaczenia danych należy do komponentu, który je przyjmuje."
  },
  {
    "lesson": "LLM-10",
    "question": "Asystent ma wyłącznie przygotowywać szkice zaproszeń. Która decyzja projektowa najlepiej ogranicza nadmierną samodzielność agenta?",
    "options": [
      "Asystent może wysyłać zaproszenia, ale zapisuje każdą wysyłkę w dzienniku.",
      "Narzędzie udostępnia asystentowi wyłącznie tworzenie szkicu.",
      "Asystent może wysyłać zaproszenia i za każdym razem opisuje tę możliwość użytkownikowi."
    ],
    "correct": 1,
    "explanation": "Ograniczenie dostępnych operacji usuwa możliwość wysyłki w tym zadaniu. Dziennik pozwala później zbadać zdarzenie, ale sam go nie powstrzyma."
  }
];
