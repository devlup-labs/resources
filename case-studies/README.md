# Engineering case studies

[All categories](../README.md)

## Architecture

- [Instagram’s early architecture](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad) - See how a small team divided work between PostgreSQL, queues and object storage.

## API reliability

- [Stripe’s idempotency keys](https://stripe.com/blog/idempotency) - See how a client can retry a payment after a lost response without charging twice.

## Data storage

- [How Discord stores trillions of messages](https://discord.com/blog/how-discord-stores-trillions-of-messages) - Learn how combining concurrent requests for the same data reduced database load before a storage migration.

## Distributed systems

- [Amazon’s Dynamo paper](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) - Examine how keeping writes available during failures can leave applications with conflicting versions to reconcile.

## Incident recovery

- [GitLab’s 2017 database outage](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/) - Trace how a staging snapshot helped restore service and why the team needed to test its backup procedures.
