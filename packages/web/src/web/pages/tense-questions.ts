export type Question = { before: string; after: string; verb?: string; options?: string[]; answer: string; alternatives?: string[]; why: string };

export const choice: Question[] = [
  { before: 'I', after: 'my grandparents last weekend.', options: ['have visited', 'visited', 'has visited'], answer: 'visited', why: '“Last weekend” is a finished time. Use the past simple: visited.' },
  { before: 'She', after: 'her keys, so she can’t open the door.', options: ['have lost', 'lose', 'has lost'], answer: 'has lost', why: 'The result matters now: she can’t open the door. Use has + lost.' },
  { before: 'We', after: 'this film twice already.', options: ['have seen', 'has seen', 'see'], answer: 'have seen', why: 'We’re counting experiences up to now. With “we,” use have + seen.' },
  { before: 'They', after: 'to Paris in 2022.', options: ['have gone', 'went', 'go'], answer: 'went', why: '“In 2022” tells you when it happened. Use the past simple: went.' },
  { before: 'He', after: 'here since he was five, and he still lives here.', options: ['live', 'have lived', 'has lived'], answer: 'has lived', why: 'He started living here in the past and still lives here now. Use has + lived.' },
  { before: 'I', after: 'my homework two hours ago.', options: ['finished', 'have finished', 'finish'], answer: 'finished', why: '“Two hours ago” tells you when the action happened. Use the past simple: finished.' },
  { before: 'Have you ever', after: 'a horse?', options: ['rode', 'ride', 'ridden'], answer: 'ridden', why: 'In “Have you ever …?” use the past participle of ride: ridden.' },
  { before: 'Maya', after: 'a new bag yesterday.', options: ['has bought', 'bought', 'buy'], answer: 'bought', why: '“Yesterday” is a finished time. The past simple of buy is bought.' },
];

export const writing: Question[] = [
  { before: 'We', after: 'a pizza last night.', verb: 'eat', answer: 'ate', why: '“Last night” is finished. The past simple of eat is ate.' },
  { before: 'I', after: 'my phone, so I can’t call you.', verb: 'lose', answer: 'have lost', why: 'The result matters now: I can’t call you. Use have + lost.' },
  { before: 'Nina', after: 'her aunt on Sunday. They had lunch together.', verb: 'visit', answer: 'visited', why: 'The second sentence tells us the visit happened in the past. Use visited.' },
  { before: 'Tom', after: 'here since March, and he still works here.', verb: 'work', answer: 'has worked', why: 'Tom started in March and still works here. Use has + worked.' },
  { before: 'We', after: 'the bus ten minutes ago.', verb: 'miss', answer: 'missed', why: '“Ten minutes ago” is a finished time. Use missed.' },
  { before: 'I', after: 'that film yet.', verb: 'not see', answer: 'haven’t seen', alternatives: ['have not seen'], why: '“Yet” means up to now. Use haven’t + seen.' },
  { before: 'He', after: 'me a message yesterday.', verb: 'send', answer: 'sent', why: '“Yesterday” tells you when. The past simple of send is sent.' },
  { before: 'Mia', after: 'her homework. Now she can go out.', verb: 'finish', answer: 'has finished', why: 'The result matters now: she can go out. Use has + finished.' },
];
