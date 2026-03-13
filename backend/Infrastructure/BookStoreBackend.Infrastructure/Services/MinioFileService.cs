using BookStoreBackend.Application.Interfaces;
using Microsoft.Extensions.Configuration;
using Minio;
using Minio.DataModel.Args;

namespace BookStoreBackend.Infrastructure.Services;

public class MinioFileService : IFileService
{
    private readonly IMinioClient _minio;
    private readonly string _bucket;
    private readonly string _publicEndpoint;

    public MinioFileService(IMinioClient minio, IConfiguration configuration)
    {
        _minio = minio;
        _bucket = configuration["Minio:Bucket"] ?? "book-images";
        _publicEndpoint = configuration["Minio:PublicEndpoint"] ?? "http://localhost:9000";
    }

    public async Task<string> UploadAsync(Stream stream, string fileName, string contentType)
    {
        await EnsureBucketAsync();

        var objectName = $"{Guid.NewGuid():N}{Path.GetExtension(fileName)}";

        await _minio.PutObjectAsync(new PutObjectArgs()
            .WithBucket(_bucket)
            .WithObject(objectName)
            .WithStreamData(stream)
            .WithObjectSize(stream.Length)
            .WithContentType(contentType));

        return $"{_publicEndpoint.TrimEnd('/')}/{_bucket}/{objectName}";
    }

    public async Task DeleteAsync(string fileUrl)
    {
        if (string.IsNullOrWhiteSpace(fileUrl)) return;

        var uri = new Uri(fileUrl);
        var path = uri.AbsolutePath.TrimStart('/');
        var slashIndex = path.IndexOf('/');
        if (slashIndex < 0) return;

        var objectName = path[(slashIndex + 1)..];

        await _minio.RemoveObjectAsync(new RemoveObjectArgs()
            .WithBucket(_bucket)
            .WithObject(objectName));
    }

    private async Task EnsureBucketAsync()
    {
        bool found = await _minio.BucketExistsAsync(new BucketExistsArgs().WithBucket(_bucket));
        if (!found)
        {
            await _minio.MakeBucketAsync(new MakeBucketArgs().WithBucket(_bucket));

            var policy = $$"""
            {
                "Version": "2012-10-17",
                "Statement": [{
                    "Effect": "Allow",
                    "Principal": {"AWS": ["*"]},
                    "Action": ["s3:GetObject"],
                    "Resource": ["arn:aws:s3:::{{_bucket}}/*"]
                }]
            }
            """;
            await _minio.SetPolicyAsync(new SetPolicyArgs()
                .WithBucket(_bucket)
                .WithPolicy(policy));
        }
    }
}
