// Only `database` reads the global. Everywhere else `process` is a local binding.
export function fromParameter(process) {
  return process.env.BUGSPLAT_DATABASE;
}

export function fromDestructuredParameter({ process }) {
  return process.env.BUGSPLAT_DATABASE;
}

export const fromArrow = (process = {}) => process.env.BUGSPLAT_DATABASE;

export function fromVar() {
  if (true) {
    var process = { env: {} };
  }
  return process.env.BUGSPLAT_DATABASE;
}

export function fromBlock() {
  {
    const process = { env: {} };
    return process.env.BUGSPLAT_DATABASE;
  }
}

export function fromCatch() {
  try {
    return null;
  } catch (process) {
    return process.env.BUGSPLAT_DATABASE;
  }
}

export const database = process.env.BUGSPLAT_DATABASE;
