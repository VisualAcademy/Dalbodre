var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
    app.UseHsts();
}

app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);
app.UseHttpsRedirection();
// Keep the historical HTML in an opaque-origin sandbox, including direct visits.
app.Use(async (context, next) =>
{
    if (context.Request.Path.Equals(new PathString("/legacy/index.html"), StringComparison.OrdinalIgnoreCase))
    {
        context.Response.Headers["Content-Security-Policy"] =
            "sandbox allow-scripts; default-src 'none'; script-src 'self' 'unsafe-inline'; " +
            "style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; " +
            "connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'";
        context.Response.Headers["X-Robots-Tag"] = "noindex, nofollow";
        context.Response.Headers["Referrer-Policy"] = "no-referrer";
    }
    await next();
});

app.UseAntiforgery();

app.MapStaticAssets();
app.MapGet("/legacy", () => Results.Redirect("/legacy/index.html"));
app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode();

app.Run();
