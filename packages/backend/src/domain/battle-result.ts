export type BattleResult = "WIN" | "LOSE" | "DRAW";

export class BattleRecord {
  constructor(
    private readonly battleRecordId: string,
    private readonly result: BattleResult,
    private readonly opponentId: string,
    private readonly note: string,
    private readonly date: Date,
  ) {}

  getBattleRecordId(): string {
    return this.battleRecordId;
  }

  getResult(): BattleResult {
    return this.result;
  }

  getOpponentId(): string {
    return this.opponentId;
  }

  getNote(): string {
    return this.note;
  }

  getDate(): Date {
    return this.date;
  }
}
