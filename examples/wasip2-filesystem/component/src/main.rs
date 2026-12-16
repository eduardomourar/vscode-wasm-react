use std::{env, fs, process::ExitCode};

fn main() -> ExitCode {
    let args: Vec<String> = env::args().skip(1).collect();
    let (dir, out) = match args.as_slice() {
        [dir, out] => (dir, out),
        _ => {
            eprintln!("usage: report <dir> <output-file>");
            return ExitCode::from(2);
        }
    };
    match write_report(dir, out) {
        Ok(count) => {
            println!("report: {count} entries from {dir} written to {out}");
            ExitCode::SUCCESS
        }
        Err(error) => {
            eprintln!("report: {error}");
            ExitCode::FAILURE
        }
    }
}

fn write_report(dir: &str, out: &str) -> std::io::Result<usize> {
    let mut lines = Vec::new();
    for entry in fs::read_dir(dir)? {
        let entry = entry?;
        let meta = entry.metadata()?;
        let kind = if meta.is_dir() { "dir " } else { "file" };
        lines.push(format!(
            "{kind} {:>8} {}",
            meta.len(),
            entry.file_name().to_string_lossy()
        ));
    }
    lines.sort();
    fs::write(out, lines.join("\n") + "\n")?;
    Ok(lines.len())
}
