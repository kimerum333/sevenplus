import './App.css'

const messages = [
  {
    speaker: 'AI GM',
    role: 'gm',
    text: '비에 젖은 고성의 현관문이 안쪽에서 천천히 열립니다. 문틈 너머로 오래된 향 냄새와 낮은 종소리가 흘러나옵니다.',
    time: '21:04',
  },
  {
    speaker: '레나',
    role: 'player',
    text: '횃불을 낮게 들고 문 안쪽의 바닥과 천장을 살핍니다. 함정이 있는지 확인하고 싶어요.',
    time: '21:05',
  },
  {
    speaker: '시스템',
    role: 'system',
    text: '위험 돌파 판정이 필요합니다. 민첩 보정치 +1을 적용해 2d6+1을 굴립니다.',
    time: '21:05',
  },
  {
    speaker: '주사위',
    role: 'roll',
    text: '2d6+1 = 8. 부분 성공입니다.',
    time: '21:06',
  },
  {
    speaker: 'AI GM',
    role: 'gm',
    text: '당신은 얇은 낚싯줄 같은 은사를 발견합니다. 하지만 그것을 피하려는 순간, 복도 끝의 그림자가 당신을 알아차립니다.',
    time: '21:06',
  },
]

const stats = [
  ['근력', '+0'],
  ['민첩', '+1'],
  ['건강', '+1'],
  ['지능', '+0'],
  ['지혜', '+2'],
  ['매력', '-1'],
]

function App() {
  return (
    <main className="appShell">
      <aside className="sidePanel sessionPanel" aria-label="세션 정보">
        <div>
          <p className="eyebrow">SevenPlus</p>
          <h1>고성의 첫 문</h1>
          <p className="sessionText">
            Dungeon World 기반 솔로 세션. WebSocket 플레이룸과 AI GM 응답 흐름을
            먼저 검증하는 MVP 화면입니다.
          </p>
        </div>

        <div className="statusList">
          <div>
            <span>모드</span>
            <strong>솔로 MVP</strong>
          </div>
          <div>
            <span>연결</span>
            <strong>WebSocket 대기</strong>
          </div>
          <div>
            <span>월드</span>
            <strong>검은 종의 변경</strong>
          </div>
        </div>

        <button className="primaryButton" type="button">
          세션 시작
        </button>
      </aside>

      <section className="tablePanel" aria-label="플레이 로그">
        <header className="tableHeader">
          <div>
            <p className="eyebrow">Play Room</p>
            <h2>실시간 플레이 로그</h2>
          </div>
          <div className="roomBadge">Room #A17</div>
        </header>

        <div className="messageList">
          {messages.map((message) => (
            <article className={`message ${message.role}`} key={`${message.time}-${message.speaker}`}>
              <div className="messageMeta">
                <strong>{message.speaker}</strong>
                <span>{message.time}</span>
              </div>
              <p>{message.text}</p>
            </article>
          ))}
        </div>

        <form className="composer">
          <input type="text" placeholder="행동을 선언하세요" aria-label="채팅 입력" />
          <button type="submit">전송</button>
        </form>
      </section>

      <aside className="sidePanel characterPanel" aria-label="캐릭터 정보">
        <section>
          <p className="eyebrow">Character</p>
          <h2>레나, 도둑</h2>
          <div className="vitals">
            <div>
              <span>HP</span>
              <strong>17 / 21</strong>
            </div>
            <div>
              <span>XP</span>
              <strong>3</strong>
            </div>
          </div>
        </section>

        <section className="statGrid" aria-label="능력치">
          {stats.map(([label, value]) => (
            <div className="stat" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </section>

        <section className="dicePanel">
          <div>
            <p className="eyebrow">Dice</p>
            <h2>2d6 + 보정치</h2>
          </div>
          <div className="diceRow" aria-label="최근 주사위 결과">
            <span>3</span>
            <span>4</span>
            <strong>+1</strong>
          </div>
          <button className="secondaryButton" type="button">
            주사위 굴리기
          </button>
        </section>
      </aside>
    </main>
  )
}

export default App
