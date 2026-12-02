import { useRef, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, BookOpen, CalendarDays, Check, Clock3, Lightbulb, ListChecks, Pencil, RotateCcw, Sparkles, Trophy, X } from 'lucide-react';
import { choice, writing } from './tense-questions';

type Mode = 'choice' | 'writing';
const normalize = (text: string) => text.toLowerCase().trim().replace(/[’‘]/g, "'").replace(/[.!?]+$/, '').replace(/\s+/g, ' ');

function Index() {
  const [mode, setMode] = useState<Mode>('choice');
  const [answers, setAnswers] = useState<Record<Mode, string[]>>({ choice: [], writing: [] });
  const [position, setPosition] = useState<Record<Mode, number>>({ choice: 0, writing: 0 });
  const [value, setValue] = useState('');
  const promptRef = useRef<HTMLDivElement>(null);
  const questions = mode === 'choice' ? choice : writing;
  const history = answers[mode];
  const index = position[mode];
  const complete = index >= questions.length;
  const q = questions[index];
  const submitted = history[index];
  const checked = submitted !== undefined;
  const matches = (response: string, i: number) => [questions[i].answer, ...(questions[i].alternatives || [])].some(item => normalize(item) === normalize(response));
  const correct = checked && matches(submitted, index);
  const score = history.filter((response, i) => matches(response, i)).length;
  const moveFocus = () => requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
  const switchMode = (next: Mode) => { if (next !== mode) { setMode(next); setValue(''); } };
  const reset = () => { setAnswers({ ...answers, [mode]: [] }); setPosition({ ...position, [mode]: 0 }); setValue(''); moveFocus(); };
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (checked) { setPosition({ ...position, [mode]: index + 1 }); setValue(''); moveFocus(); }
    else if (value.trim()) setAnswers({ ...answers, [mode]: [...history, value.trim()] });
  };
  return (
    <div className="site" id="top">
      <header className="topbar">
        <a href="#top" className="brand" aria-label="Tense Studio home"><span className="brand-icon"><BookOpen size={20} strokeWidth={2.5}/></span>Tense Studio</a>
        <span className="level">A2 · ENGLISH</span>
        <nav aria-label="Main navigation"><a className="nav-guide" href="#guide">Grammar guide</a><a className="button green" href="#practice">Practice <ArrowRight size={16}/></a></nav>
      </header>
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="eyebrow hero-label"><Sparkles size={14}/> ENGLISH GRAMMAR PRACTICE</div>
          <h1 id="hero-title">Present perfect<br/><span>or</span> past simple?</h1>
          <p>Learn when to use each tense, then practise with short exercises and find out why each answer works.</p>
          <a href="#practice" className="button blue">Start practising <ArrowDown size={17}/></a>
          <img className="hero-art" src="/images/tense-hero.svg" alt="Two learners with books say ‘I went yesterday’ and ‘I’ve been there!’" width="810" height="402"/>
        </section>
        <div className="example-strip" aria-label="Two quick examples">
          <div><CalendarDays size={16}/><b>PAST SIMPLE</b><span>I saw it yesterday.</span></div>
          <Sparkles size={19} className="strip-spark" aria-hidden="true"/>
          <div><Clock3 size={16}/><b>PRESENT PERFECT</b><span>I’ve seen it before.</span></div>
        </div>
        <section className="guide section-wrap" id="guide" aria-labelledby="guide-title">
          <div className="section-intro"><div className="eyebrow"><BookOpen size={15}/> QUICK GRAMMAR GUIDE</div><h2 id="guide-title">What’s the difference?</h2><p>Ask yourself: am I saying when it happened, or does it matter now?</p></div>
          <div className="guide-grid">
            <article className="lesson past"><div className="lesson-top"><CalendarDays size={25}/><span>01 / FINISHED PAST</span></div><h3>Past simple</h3><p>Use it for actions at a finished time in the past.</p><div className="formula">subject + past form <span>(played, went)</span></div><p className="sentence">I <strong>visited</strong> Rome last year.</p><div className="signals"><span>yesterday</span><span>last year</span><span>two days ago</span></div></article>
            <article className="lesson perfect"><div className="lesson-top"><Clock3 size={25}/><span>02 / CONNECTED TO NOW</span></div><h3>Present perfect</h3><p>Use it for experiences without saying when, or for past actions that still matter now.</p><div className="formula">have / has + past participle <span>(played, been)</span></div><p className="sentence">I <strong>have visited</strong> Rome twice.</p><div className="signals"><span>ever</span><span>never</span><span>since</span><span>yet</span></div></article>
          </div>
          <div className="tip"><Lightbulb size={20}/><p><strong>Quick tip:</strong> Use the past simple with a finished time: “I saw it yesterday,” not “I’ve seen it yesterday.”</p></div>
        </section>
        <section className="practice" id="practice" aria-labelledby="practice-title">
          <div className="section-wrap"><div className="section-intro"><div className="eyebrow"><Pencil size={15}/> YOUR TURN</div><h2 id="practice-title">Put it into practice.</h2><p>Try both exercise types. You’ll get an explanation after every answer.</p></div>
          <div className="exercise">
            <div className="mode-switch" role="group" aria-label="Exercise type"><button type="button" aria-pressed={mode === 'choice'} onClick={() => switchMode('choice')}><ListChecks size={18}/> Multiple choice</button><button type="button" aria-pressed={mode === 'writing'} onClick={() => switchMode('writing')}><Pencil size={16}/> Fill in the blank</button></div>
            <div className="quiz-card">
              <div className="progress-meta"><span>{complete ? 'Exercise complete' : `Question ${index + 1} of ${questions.length}`}</span><span>{score} correct</span></div>
              <progress max={questions.length} value={history.length} aria-label="Questions answered"/>
              {complete ? <div className="results" ref={promptRef} tabIndex={-1}><div className="trophy"><Trophy size={27}/></div><h3>You got {score} out of {questions.length}!</h3><p>{score === questions.length ? 'You got every answer right.' : 'Review any answers you missed, then try again.'}</p>
                {score < questions.length && <details className="review"><summary>Review missed answers</summary><ol>{history.map((response, i) => !matches(response, i) && <li key={i}><strong>{questions[i].before} {questions[i].answer} {questions[i].after}</strong><br/>You answered: {response}<br/>{questions[i].why}</li>)}</ol></details>}
                <div className="result-actions"><button className="button blue" onClick={reset}><RotateCcw size={16}/> Try again</button><button className="button outline" onClick={() => { switchMode(mode === 'choice' ? 'writing' : 'choice'); moveFocus(); }}>Switch exercise <ArrowRight size={16}/></button></div></div> :
                <form onSubmit={onSubmit}>
                  <div className="question" tabIndex={-1} ref={promptRef}><p>{mode === 'choice' ? 'Choose the correct answer.' : 'Use the verb in brackets to complete the sentence.'}</p><h3 id="question-text">{q.before} <span className="blank" aria-label="blank">___</span> {q.after} {q.verb && <small>({q.verb})</small>}</h3></div>
                  {q.options ? <fieldset aria-labelledby="question-text" className="options" disabled={checked}>{q.options.map((option, i) => <label key={option} className={`option ${checked && option === q.answer ? 'right' : checked && submitted === option ? 'wrong' : (checked ? submitted : value) === option ? 'selected' : ''}`}><input type="radio" name="answer" value={option} checked={(checked ? submitted : value) === option} onChange={() => setValue(option)}/><span className="letter">{String.fromCharCode(65 + i)}</span>{option}{checked && option === q.answer ? <Check size={18} className="option-mark"/> : checked && submitted === option ? <X size={18} className="option-mark"/> : null}</label>)}</fieldset> : <div className="write"><label htmlFor="answer-input">Your answer</label><input id="answer-input" value={checked ? submitted : value} onChange={event => setValue(event.target.value)} readOnly={checked} placeholder="Type your answer here" autoComplete="off" autoCapitalize="off" spellCheck={false}/></div>}
                  <div aria-live="polite">{checked && <div className={`feedback ${correct ? 'right' : 'wrong'}`}>{correct ? <Check size={21}/> : <Lightbulb size={21}/>}<div><strong>{correct ? 'That’s right!' : `Correct answer: ${q.answer}`}</strong><p>{q.why}</p></div></div>}</div>
                  <div className="form-actions"><button className="button blue" type="submit" disabled={!checked && !value.trim()}>{!checked ? 'Check answer' : index + 1 === questions.length ? 'See results' : 'Next question'} <ArrowRight size={17}/></button></div>
                </form>}
            </div>
          </div></div>
        </section>
      </main>
      <footer><a href="#top" className="brand"><span className="brand-icon"><BookOpen size={18} strokeWidth={2.5}/></span>Tense Studio</a><span>English grammar practice · A2</span><a className="back-top" href="#top">Back to top <ArrowUp size={16}/></a></footer>
    </div>
  );
}
export default Index;
