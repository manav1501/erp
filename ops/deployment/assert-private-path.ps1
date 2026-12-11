param([Parameter(Mandatory=$true)][string]$Path)
$ErrorActionPreference = 'Stop'
try {
  $item = Get-Item -LiteralPath $Path -Force
  if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) { exit 1 }
  $acl = Get-Acl -LiteralPath $Path
  $userSid = [Security.Principal.WindowsIdentity]::GetCurrent().User.Value
  $owner = $acl.GetOwner([Security.Principal.SecurityIdentifier]).Value
  if ($owner -ne $userSid) { exit 1 }
  foreach ($rule in $acl.Access) {
    if ($rule.AccessControlType -eq 'Allow') {
      $sid = $rule.IdentityReference.Translate([Security.Principal.SecurityIdentifier]).Value
      if ($sid -notin @($userSid, 'S-1-5-18', 'S-1-5-32-544')) { exit 1 }
    }
  }
  exit 0
} catch { exit 1 }
