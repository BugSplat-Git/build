// A var in a class static block or a function body does not reach the reads outside them.
export class Holder {
  static {
    var process = { env: {} };
    Holder.local = process.env.BUGSPLAT_DATABASE;
  }
}

export function lookup(database = process.env.BUGSPLAT_DATABASE) {
  var process;
  return [database, process];
}

export const database = process.env.BUGSPLAT_DATABASE;
