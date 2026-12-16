use std::env;

use wasip3::http::{
    client,
    types::{ErrorCode, Fields, Method, Request, Scheme},
};
use wasip3::{wit_future, wit_stream};

wasip3::cli::command::export!(Fetch);

struct Fetch;

impl wasip3::exports::cli::run::Guest for Fetch {
    async fn run() -> Result<(), ()> {
        let endpoint = match env::var("MESSAGE_ENDPOINT") {
            Ok(value) => value,
            Err(_) => {
                eprintln!("fetch: MESSAGE_ENDPOINT is not set");
                return Err(());
            }
        };
        let paths: Vec<String> = env::args().skip(1).collect();
        let paths = if paths.is_empty() {
            vec!["/message".to_string(), "/time".to_string()]
        } else {
            paths
        };

        let responses = futures::future::join_all(paths.iter().map(|path| get(&endpoint, path))).await;

        let mut output = String::new();
        let mut failed = false;
        for (path, response) in paths.iter().zip(responses) {
            match response {
                Ok((status, body)) => output.push_str(&format!("GET {path} -> {status}\n{body}\n")),
                Err(error) => {
                    failed = true;
                    output.push_str(&format!("GET {path} failed: {error:?}\n"));
                }
            }
        }
        print(output).await;
        if failed { Err(()) } else { Ok(()) }
    }
}

async fn get(endpoint: &str, path: &str) -> Result<(u16, String), ErrorCode> {
    let (scheme, authority) = endpoint
        .split_once("://")
        .ok_or_else(|| ErrorCode::InternalError(Some("endpoint has no scheme".to_string())))?;
    let scheme = match scheme {
        "http" => Scheme::Http,
        "https" => Scheme::Https,
        other => Scheme::Other(other.to_string()),
    };

    let (_trailers_tx, trailers_rx) = wit_future::new(|| Ok(None));
    let (request, _sent) = Request::new(Fields::new(), None, trailers_rx, None);
    request.set_method(&Method::Get).map_err(|()| invalid("method"))?;
    request.set_scheme(Some(&scheme)).map_err(|()| invalid("scheme"))?;
    request.set_authority(Some(authority)).map_err(|()| invalid("authority"))?;
    request.set_path_with_query(Some(path)).map_err(|()| invalid("path"))?;

    let response = client::send(request).await?;
    let status = response.get_status_code();
    let (_done_tx, done_rx) = wit_future::new(|| Ok(()));
    let (body, _trailers) = wasip3::http::types::Response::consume_body(response, done_rx);
    let bytes = body.collect().await;
    Ok((status, String::from_utf8_lossy(&bytes).into_owned()))
}

fn invalid(field: &str) -> ErrorCode {
    ErrorCode::InternalError(Some(format!("invalid request {field}")))
}

async fn print(text: String) {
    let (mut tx, rx) = wit_stream::new();
    futures::join!(
        async {
            wasip3::cli::stdout::write_via_stream(rx).await.unwrap();
        },
        async {
            let remaining = tx.write_all(text.into_bytes()).await;
            assert!(remaining.is_empty());
            drop(tx);
        }
    );
}
