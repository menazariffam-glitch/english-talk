/* English Talk - dialogue content.
   To add a topic later, append an object to TOPICS:
   { id, title, icon, blurb, scenes: [ { id, title, level, steps: [ {ai:"..."} | {user:{say:"...", accept:["...","..."]}} ] } ] }
   The first entry in accept is the sentence the app teaches; the others are other correct ways to say it. */
window.TOPICS = [
  {
    id: 'casino', title: 'Casino', icon: '🎰', blurb: 'Guests, bets and the cage',
    scenes: [
      {
        id: 'table', title: 'Welcome a guest at the table', level: 'Easy',
        steps: [
          { ai: 'Good evening, sir. Welcome to the roulette table.' },
          { user: { say: 'Good evening. What is the minimum bet on this table?',
            accept: ['good evening what is the minimum bet on this table',
                     'hello what is the minimum bet here',
                     'good evening what is the minimum bet',
                     'what is the minimum bet on this table'] } },
          { ai: 'The minimum is five dollars, and the maximum is five hundred.' },
          { user: { say: 'Thank you. I would like to change one hundred dollars.',
            accept: ['thank you i would like to change one hundred dollars',
                     'thanks i want to change one hundred dollars',
                     'i would like to change a hundred dollars',
                     'thank you i would like to change 100 dollars'] } },
          { ai: 'Certainly. I will bring you the chips now.' },
          { user: { say: 'Could you give me ten chips of ten, please?',
            accept: ['could you give me ten chips of ten please',
                     'can you give me ten chips of ten please',
                     'ten chips of ten please',
                     'please give me ten chips of ten'] } },
          { ai: 'Of course. Good luck, sir.' },
          { user: { say: 'Thank you very much. Good luck to you too.',
            accept: ['thank you very much good luck to you too',
                     'thank you very much',
                     'thanks a lot good luck to you too'] } }
        ]
      },
      {
        id: 'angry', title: 'A guest says the machine paid wrong', level: 'Medium',
        steps: [
          { ai: 'Good evening, sir. How can I help you?' },
          { user: { say: 'I think the slot machine paid me the wrong amount.',
            accept: ['i think the slot machine paid me the wrong amount',
                     'the slot machine paid me the wrong amount',
                     'i think this machine paid me wrong',
                     'i think the machine paid me the wrong amount'] } },
          { ai: 'I am sorry about that. May I see your ticket, please?' },
          { user: { say: 'Here is my ticket. I should have won two hundred dollars.',
            accept: ['here is my ticket i should have won two hundred dollars',
                     'here is my ticket i should win two hundred dollars',
                     'this is my ticket i should have won 200 dollars',
                     'here is my ticket i should have won two hundred'] } },
          { ai: 'Let me check it with the floor manager. Please wait a moment.' },
          { user: { say: 'Thank you. I will wait here.',
            accept: ['thank you i will wait here',
                     'thanks i will wait here',
                     'ok i will wait here thank you'] } },
          { ai: 'The manager says you are right. We will pay you now.' },
          { user: { say: 'I appreciate that. Thank you for your help.',
            accept: ['i appreciate that thank you for your help',
                     'thank you for your help',
                     'i appreciate it thanks for your help'] } }
        ]
      }
    ]
  },
  {
    id: 'restaurant', title: 'Restaurant', icon: '🍽️', blurb: 'Ordering, drinks, problems',
    scenes: [
      {
        id: 'order', title: 'Ordering dinner', level: 'Easy',
        steps: [
          { ai: 'Good evening. Do you have a reservation?' },
          { user: { say: 'No, I do not. Do you have a table for two?',
            accept: ['no i do not do you have a table for two',
                     'no i dont do you have a table for two',
                     'no do you have a table for two',
                     'no i do not have a reservation do you have a table for two'] } },
          { ai: 'Yes, of course. Would you like to sit inside or outside?' },
          { user: { say: 'Outside, please. It is a nice evening.',
            accept: ['outside please it is a nice evening',
                     'outside please',
                     'outside please the weather is nice'] } },
          { ai: 'Here is the menu. Can I get you something to drink?' },
          { user: { say: 'I would like a glass of water and a cola, please.',
            accept: ['i would like a glass of water and a cola please',
                     'i want a glass of water and a cola please',
                     'a glass of water and a cola please',
                     'i would like water and a cola please'] } },
          { ai: 'Are you ready to order?' },
          { user: { say: 'Yes. I would like the grilled chicken with rice.',
            accept: ['yes i would like the grilled chicken with rice',
                     'i would like the grilled chicken with rice',
                     'yes i want the grilled chicken with rice',
                     'yes the grilled chicken with rice please'] } }
        ]
      },
      {
        id: 'cold', title: 'Something is wrong with the food', level: 'Medium',
        steps: [
          { ai: 'How is your meal tonight?' },
          { user: { say: 'I am sorry, but my soup is cold.',
            accept: ['i am sorry but my soup is cold',
                     'sorry but my soup is cold',
                     'im sorry but my soup is cold',
                     'my soup is cold'] } },
          { ai: 'I am very sorry. Would you like me to bring you another one?' },
          { user: { say: 'Yes, please. And could I have some more bread?',
            accept: ['yes please and could i have some more bread',
                     'yes please could i have some more bread',
                     'yes please and can i have more bread'] } },
          { ai: 'Right away, sir. Anything else?' },
          { user: { say: 'No, that is all. Thank you.',
            accept: ['no that is all thank you',
                     'no thats all thanks',
                     'no that is everything thank you'] } }
        ]
      }
    ]
  },
  {
    id: 'hotel', title: 'Hotel', icon: '🏨', blurb: 'Check in, ask for help',
    scenes: [
      {
        id: 'checkin', title: 'Check in at the front desk', level: 'Easy',
        steps: [
          { ai: 'Good afternoon. Welcome to the Sheraton. How can I help you?' },
          { user: { say: 'Good afternoon. I have a reservation for two nights.',
            accept: ['good afternoon i have a reservation for two nights',
                     'hello i have a reservation for two nights',
                     'i have a reservation for two nights',
                     'good afternoon i have a booking for two nights'] } },
          { ai: 'May I have your name and your passport, please?' },
          { user: { say: 'My name is Mina Fam. Here is my passport.',
            accept: ['my name is mina fam here is my passport',
                     'my name is mina fam this is my passport',
                     'mina fam here is my passport'] } },
          { ai: 'Thank you. Your room is on the fifth floor. Breakfast is from six to ten.' },
          { user: { say: 'What time is check out?',
            accept: ['what time is check out', 'what time is checkout', 'when is check out', 'what is the check out time'] } },
          { ai: 'Check out is at twelve noon, sir.' },
          { user: { say: 'Thank you. Could you help me with my bags?',
            accept: ['thank you could you help me with my bags',
                     'thanks can you help me with my bags',
                     'could you help me with my luggage please'] } }
        ]
      },
      {
        id: 'room', title: 'Calling the front desk about the room', level: 'Medium',
        steps: [
          { ai: 'Front desk. How may I help you?' },
          { user: { say: 'Hello. The air conditioner in my room is not working.',
            accept: ['hello the air conditioner in my room is not working',
                     'the air conditioner in my room is not working',
                     'hello the air conditioning in my room is not working',
                     'my air conditioner is not working'] } },
          { ai: 'I am sorry about that. I will send a technician right away.' },
          { user: { say: 'Thank you. Could you also send two more towels?',
            accept: ['thank you could you also send two more towels',
                     'thanks could you also send two more towels',
                     'could you also send two more towels please'] } },
          { ai: 'Certainly, sir. Anything else?' },
          { user: { say: 'No, that is all. Thank you for your help.',
            accept: ['no that is all thank you for your help',
                     'no thats all thanks for your help',
                     'nothing else thank you'] } }
        ]
      }
    ]
  },
  {
    id: 'travel', title: 'Airport & travel', icon: '✈️', blurb: 'Check in, bags, gates',
    scenes: [
      {
        id: 'checkin', title: 'Checking in at the airport', level: 'Easy',
        steps: [
          { ai: 'Good morning. May I see your passport and ticket, please?' },
          { user: { say: 'Good morning. Here you are.',
            accept: ['good morning here you are', 'good morning here it is', 'here you are good morning', 'good morning here is my passport'] } },
          { ai: 'Are you checking any bags today?' },
          { user: { say: 'Yes, one bag. And I would like a window seat, please.',
            accept: ['yes one bag and i would like a window seat please',
                     'yes one bag i would like a window seat please',
                     'one bag and a window seat please',
                     'yes one bag and i want a window seat'] } },
          { ai: 'Your gate is B twelve. Boarding starts at ten thirty.' },
          { user: { say: 'How long does the flight take?',
            accept: ['how long does the flight take', 'how long is the flight', 'how many hours is the flight'] } },
          { ai: 'The flight takes about four hours, sir.' },
          { user: { say: 'Thank you. Where can I find gate B twelve?',
            accept: ['thank you where can i find gate b twelve',
                     'thanks where is gate b twelve',
                     'where can i find gate b12 please'] } }
        ]
      },
      {
        id: 'passport', title: 'At passport control', level: 'Medium',
        steps: [
          { ai: 'Where are you travelling today?' },
          { user: { say: 'I am going to Cairo for one week.',
            accept: ['i am going to cairo for one week',
                     'im going to cairo for one week',
                     'i am travelling to cairo for one week',
                     'to cairo for one week'] } },
          { ai: 'Is this your first visit?' },
          { user: { say: 'No, I live there. I am coming back from a holiday.',
            accept: ['no i live there i am coming back from a holiday',
                     'no i live there im coming back from holiday',
                     'no i live in cairo i am coming back from a holiday'] } },
          { ai: 'What do you do for work?' },
          { user: { say: 'I work in a casino at a hotel.',
            accept: ['i work in a casino at a hotel', 'i work in a hotel casino', 'i work at a casino in a hotel'] } },
          { ai: 'Thank you. Have a good trip.' },
          { user: { say: 'Thank you very much. Have a nice day.',
            accept: ['thank you very much have a nice day', 'thanks have a nice day', 'thank you have a good day'] } }
        ]
      }
    ]
  },
  {
    id: 'interview', title: 'Job interview', icon: '💼', blurb: 'About you, your experience',
    scenes: [
      {
        id: 'hoteljob', title: 'Interview for a hotel job', level: 'Medium',
        steps: [
          { ai: 'Good morning. Please sit down. Tell me about yourself.' },
          { user: { say: 'Good morning. My name is Mina. I have worked in a casino for five years.',
            accept: ['good morning my name is mina i have worked in a casino for five years',
                     'my name is mina i have worked in a casino for five years',
                     'good morning i am mina i have worked in a casino for five years'] } },
          { ai: 'Why do you want to work with us?' },
          { user: { say: 'I like working with people, and I want to learn more.',
            accept: ['i like working with people and i want to learn more',
                     'i like working with people and i want to learn',
                     'i enjoy working with people and i want to learn more'] } },
          { ai: 'What is your biggest strength?' },
          { user: { say: 'I stay calm when a guest is angry.',
            accept: ['i stay calm when a guest is angry', 'i stay calm when guests are angry', 'i keep calm when a guest is angry'] } },
          { ai: 'Thank you. Do you have any questions for me?' },
          { user: { say: 'Yes. What are the working hours?',
            accept: ['yes what are the working hours', 'what are the working hours', 'yes what are the hours'] } }
        ]
      },
      {
        id: 'experience', title: 'Talking about your experience', level: 'Medium',
        steps: [
          { ai: 'What do you do in your current job?' },
          { user: { say: 'I deal with guests and I check the tables.',
            accept: ['i deal with guests and i check the tables',
                     'i deal with guests and check the tables',
                     'i look after guests and check the tables'] } },
          { ai: 'Can you work at night?' },
          { user: { say: 'Yes, I can. I am used to night shifts.',
            accept: ['yes i can i am used to night shifts', 'yes i can im used to night shifts', 'yes i can i am used to working at night'] } },
          { ai: 'When can you start?' },
          { user: { say: 'I can start next week.',
            accept: ['i can start next week', 'i could start next week', 'i can start from next week'] } },
          { ai: 'Thank you. We will call you soon.' },
          { user: { say: 'Thank you for your time.',
            accept: ['thank you for your time', 'thanks for your time', 'thank you very much for your time'] } }
        ]
      }
    ]
  },
  {
    id: 'doctor', title: 'Doctor & pharmacy', icon: '🩺', blurb: 'Symptoms, medicine',
    scenes: [
      {
        id: 'clinic', title: 'At the clinic', level: 'Easy',
        steps: [
          { ai: 'Good morning. What is the problem?' },
          { user: { say: 'I have a headache and a sore throat.',
            accept: ['i have a headache and a sore throat', 'i have a headache and sore throat', 'i have a headache and my throat hurts'] } },
          { ai: 'How long have you had these symptoms?' },
          { user: { say: 'For three days. I also have a fever.',
            accept: ['for three days i also have a fever', 'three days i also have a fever', 'for three days and i have a fever'] } },
          { ai: 'Do you have any allergies?' },
          { user: { say: 'No, I do not.',
            accept: ['no i do not', 'no i dont', 'no i do not have any allergies', 'no'] } },
          { ai: 'Take this medicine twice a day and drink a lot of water.' },
          { user: { say: 'Thank you, doctor. How many days should I take it?',
            accept: ['thank you doctor how many days should i take it',
                     'thank you doctor how many days do i take it',
                     'thanks doctor for how many days should i take it'] } }
        ]
      },
      {
        id: 'pharmacy', title: 'At the pharmacy', level: 'Easy',
        steps: [
          { ai: 'Good evening. How can I help you?' },
          { user: { say: 'I need something for a stomach ache.',
            accept: ['i need something for a stomach ache', 'i need something for stomach ache', 'do you have something for a stomach ache'] } },
          { ai: 'Do you have a prescription?' },
          { user: { say: 'No, I do not. Is there something without a prescription?',
            accept: ['no i do not is there something without a prescription',
                     'no i dont is there something without a prescription',
                     'no is there something without a prescription'] } },
          { ai: 'Yes, this one is very good. Take one tablet after meals.' },
          { user: { say: 'How much does it cost?',
            accept: ['how much does it cost', 'how much is it', 'how much does this cost'] } },
          { ai: 'It is forty pounds, sir.' },
          { user: { say: 'Okay, I will take it. Thank you.',
            accept: ['okay i will take it thank you', 'ok i will take it thanks', 'fine i will take it thank you'] } }
        ]
      }
    ]
  },
  {
    id: 'shopping', title: 'Shopping', icon: '🛍️', blurb: 'Sizes, trying on, paying',
    scenes: [
      {
        id: 'shirt', title: 'Buying a shirt', level: 'Easy',
        steps: [
          { ai: 'Hello. Can I help you find something?' },
          { user: { say: 'Yes, I am looking for a blue shirt.',
            accept: ['yes i am looking for a blue shirt', 'yes im looking for a blue shirt', 'i am looking for a blue shirt'] } },
          { ai: 'What size do you wear?' },
          { user: { say: 'Medium, please. Can I try it on?',
            accept: ['medium please can i try it on', 'medium can i try it on', 'i wear medium can i try it on'] } },
          { ai: 'Of course. The fitting room is over there.' },
          { user: { say: 'How much is it?',
            accept: ['how much is it', 'how much does it cost', 'what is the price'] } },
          { ai: 'It is three hundred pounds.' },
          { user: { say: 'That is fine. I will take it.',
            accept: ['that is fine i will take it', 'ok i will take it', 'thats fine i will take it'] } }
        ]
      },
      {
        id: 'return', title: 'Changing the size and paying', level: 'Medium',
        steps: [
          { ai: 'Is the shirt okay?' },
          { user: { say: 'It is a little small. Do you have a larger size?',
            accept: ['it is a little small do you have a larger size',
                     'it is too small do you have a larger size',
                     'its a little small do you have a bigger size'] } },
          { ai: 'Yes, here is a large one.' },
          { user: { say: 'Thank you. Can I pay by card?',
            accept: ['thank you can i pay by card', 'thanks can i pay by card', 'can i pay with a card'] } },
          { ai: 'Yes, of course. Please tap your card here.' },
          { user: { say: 'Done. Could I have the receipt, please?',
            accept: ['done could i have the receipt please', 'could i have the receipt please', 'can i have the receipt please'] } }
        ]
      }
    ]
  }
];
