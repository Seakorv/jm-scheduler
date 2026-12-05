use axum::{body::Bytes, extract::rejection::BytesRejection};
use chrono::NaiveDate;
use serde::Deserialize;
use ts_rs::TS;

use jmetro_core::{Project, load_project};

use crate::error::{ApiError, AppJson};

#[derive(Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct NewProjectRequest {
    name: String,
    event_date: NaiveDate,
}

pub async fn new_handler(
    AppJson(request): AppJson<NewProjectRequest>,
) -> Result<AppJson<Project>, ApiError> {
    if request.name.trim().is_empty() {
        return Err(ApiError::BadRequest(String::from("project name is empty")));
    }
    Ok(AppJson(Project::new(request.name, request.event_date)))
}

pub async fn validate_handler(
    body: Result<Bytes, BytesRejection>,
) -> Result<AppJson<Project>, ApiError> {
    let body = body?;
    let text =
        std::str::from_utf8(&body).map_err(|error| ApiError::BadRequest(error.to_string()))?;

    let project = load_project(text)?;

    Ok(AppJson(project))
}
