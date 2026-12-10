# Read-only MCP regression harness. Windows PowerShell 5.1+.
# Authored from the successful manual test; consolidated script not yet executed.
param(
    [string]$Endpoint = "https://plugin-services.zhivixa.workers.dev/mcp",
    [string]$ExpectedVersion = "0.8.2",
    [string]$ExpectedCatalogCommit = "96bcc8b30b7b0667f1b881707653d83413c603c4",
    [string]$ExpectedSourceCommit = "e495eef6ebfca41680870674f8762f2b04faa31f"
)
$ErrorActionPreference = "Stop"
$headers = @{ Accept = "application/json, text/event-stream" }
function Send-Rpc($body) {
    Invoke-WebRequest -UseBasicParsing -Uri $Endpoint -Method Post -Headers $headers -ContentType "application/json" -Body ($body | ConvertTo-Json -Depth 20 -Compress) -TimeoutSec 30
}
function Read-Rpc($response, $id) {
    $raw = [string]$response.Content
    if ($raw.TrimStart().StartsWith("{")) {
        $reply = $raw | ConvertFrom-Json
    } else {
        $reply = $null
        foreach ($line in ($raw -split "\r?\n")) {
            if ($line.StartsWith("data:")) {
                $candidate = $line.Substring(5).Trim() | ConvertFrom-Json
                if ($candidate.id -eq $id) { $reply = $candidate; break }
            }
        }
    }
    if ($null -eq $reply -or $reply.id -ne $id -or $reply.error -or $null -eq $reply.result) {
        throw "Invalid or failed JSON-RPC response for id $id"
    }
    $reply.result
}
function Assert-Test([bool]$condition, [string]$label) {
    if (-not $condition) { throw "FAIL: $label" }
    Write-Host "PASS: $label"
}
$init = Send-Rpc @{jsonrpc="2.0";id=1;method="initialize";params=@{protocolVersion="2025-03-26";capabilities=@{};clientInfo=@{name="MCP-Test";version="1.0.0"}}}
$r = Read-Rpc $init 1
Assert-Test ($r.serverInfo.name -eq "Zhivixa Plugin Services" -and $r.protocolVersion -eq "2025-03-26") "initialize"
if ($init.Headers["Mcp-Session-Id"]) { $headers["Mcp-Session-Id"] = $init.Headers["Mcp-Session-Id"] }
$headers["MCP-Protocol-Version"] = $r.protocolVersion
Send-Rpc @{jsonrpc="2.0";method="notifications/initialized"} | Out-Null
$r = Read-Rpc (Send-Rpc @{jsonrpc="2.0";id=2;method="tools/list"}) 2
foreach ($name in @("get_plugin_catalog","get_release_notes","check_for_updates")) {
    Assert-Test ($r.tools.name -contains $name) "discovery $name"
}
function Call-Tool($id,$name,$arguments) {
    $response = Send-Rpc @{jsonrpc="2.0";id=$id;method="tools/call";params=@{name=$name;arguments=$arguments}}
    Assert-Test ($response.StatusCode -eq 200) "$name HTTP 200"
    $result = Read-Rpc $response $id
    if ($result.isError) { throw "Tool failed: $name" }
    $item = @($result.content | Where-Object { $_.type -eq "text" })[0]
    if ($null -eq $item) { throw "Missing text result: $name" }
    $item.text | ConvertFrom-Json
}
$catalog = Call-Tool 3 "get_plugin_catalog" @{}
$release = @($catalog.releases | Where-Object { $_.id -eq "ai-collaboration" })
Assert-Test ($release.Count -eq 1 -and $release[0].version -eq $ExpectedVersion -and $release[0].status -eq "release-ready" -and $catalog.catalog_commit -eq $ExpectedCatalogCommit -and $release[0].source_commit -eq $ExpectedSourceCommit) "catalog provenance"
$notes = Call-Tool 4 "get_release_notes" @{plugin_id="ai-collaboration"}
Assert-Test ($notes.version -eq $ExpectedVersion -and $notes.source_commit -eq $ExpectedSourceCommit -and @($notes.release_notes).Count -gt 0) "release notes"
$id = 5
foreach ($version in @("0.7.0","0.8.1","0.8.2","0.8.3")) {
    $r = Call-Tool $id "check_for_updates" @{plugin_id="ai-collaboration";installed_version=$version}
    $expected = [version]$version -lt [version]$ExpectedVersion
    Assert-Test ($r.installed_version -eq $version -and $r.latest_version -eq $ExpectedVersion -and $r.update_available -is [bool] -and $r.update_available -eq $expected -and $r.catalog_commit -eq $ExpectedCatalogCommit -and $r.source_commit -eq $ExpectedSourceCommit) "version $version"
    $id++
}
Write-Host "PASS: all direct MCP regression checks. Native ChatGPT acceptance is separate."
