use std::{env, fs, process::ExitCode};

fn main() -> ExitCode {
    let paths: Vec<String> = env::args().skip(1).collect();
    if paths.is_empty() {
        eprintln!("usage: wordcount <file>...");
        return ExitCode::from(2);
    }
    let mut status = ExitCode::SUCCESS;
    for path in paths {
        match fs::read_to_string(&path) {
            Ok(text) => println!(
                "{:>6} lines {:>6} words {:>6} bytes  {}",
                text.lines().count(),
                text.split_whitespace().count(),
                text.len(),
                path
            ),
            Err(error) => {
                eprintln!("wordcount: {path}: {error}");
                status = ExitCode::FAILURE;
            }
        }
    }
    status
}
